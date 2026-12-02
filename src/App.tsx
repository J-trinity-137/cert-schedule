import { useEffect, useMemo, useState } from 'react';
import {
  buildShareableUrl,
  formatWithCommas,
  readUrlEnumParam,
  readUrlNumberParam,
  type BrandSeed,
  stripMountBase,
  navigateMountPath,
  joinMountPath,
} from '@trinity/app-kit-core';
import {
  ActionBar,
  AppKitThemeProvider,
  BusinessLegalFooter,
  DualAdSlot,
  EndorsedBrandTitle,
  MoneyInput,
  ResponsiveDataTable,
  ResponsiveSplitShell,
  SeoFaqSection,
  ShareResultBar,
  StatutoryPracticalSection,
  StepBreakdown,
  useDocumentSeo,
} from '@trinity/app-kit-capacitor';
import {
  NATIONAL_CERTS,
  computeDaysUntil,
  evaluateEngineerEligibility,
  type CertTier,
  type EducationLevel,
  type NationalCertItem,
} from './data/certData.ts';
import { buildCertPracticalKit } from './data/practicalKit.ts';
import {
  ACCREDITED_PRIVATE_CERTS,
  calculateNaeilBaeumCopay,
  type KdcSupportTier,
} from './data/verifyData.ts';

type RouteMode = 'schedule' | 'check' | 'verify' | 'detail';

const CERT_BRAND: BrandSeed = {
  primary: '#0369a1',
  onPrimary: '#ffffff',
  accent: '#0369a1',
  radius: 12,
};

const BOOKMARK_KEY = 'fb_cert_bookmarks_v1';

const POPULAR_CHIPS = [
  '전기기사',
  '산안기',
  '정처기',
  '지게차',
  '컴활',
  '한국사',
  '사회복지사',
  '공인중개사',
] as const;

const ELIGIBILITY_RULE_TABLE = [
  {
    grade: '기사 (국가기술자격)',
    eduReq: '4년제 관련학과 졸업(예정)',
    workReq: '실무 4년 이상',
    creditReq: '106학점 (타전공 48)',
  },
  {
    grade: '산업기사 (국가기술자격)',
    eduReq: '2·3년제 관련학과 졸업(예정)',
    workReq: '실무 2년 이상',
    creditReq: '41학점 이상',
  },
  {
    grade: '정보처리기사 · 빅분기',
    eduReq: '전공 무관 4년제 졸업(예정)',
    workReq: '실무 4년 이상',
    creditReq: '106학점 이상',
  },
  {
    grade: '기능사 · 컴활 · 한국사',
    eduReq: '학력 · 전공 제한 없음',
    workReq: '제한 없음',
    creditReq: '즉시 응시',
  },
] as const;

function parseRoute(): { mode: RouteMode; slug: string | null } {
  if (typeof window === 'undefined') return { mode: 'schedule', slug: null };
  const p = stripMountBase(window.location.pathname, import.meta.env.BASE_URL).replace(/\/+$/, '');
  if (p.startsWith('/cert/')) {
    return { mode: 'detail', slug: p.slice('/cert/'.length) || null };
  }
  if (p.endsWith('/check')) {
    return { mode: 'check', slug: null };
  }
  if (p.endsWith('/verify')) {
    return { mode: 'verify', slug: null };
  }
  return { mode: 'schedule', slug: null };
}

function loadSavedSlugs(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BOOKMARK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function App() {
  const initSearch =
    typeof window !== 'undefined' ? window.location.search : '';

  const [route, setRoute] = useState(parseRoute);
  const [nowMs] = useState(() => Date.now());

  const [query, setQuery] = useState<string>('');
  const [tierFilter, setTierFilter] = useState<'all' | 'saved' | CertTier>(() =>
    readUrlEnumParam(
      initSearch,
      'tier',
      ['all', 'saved', 'engineer', 'technician', 'office', 'professional'] as const,
      'all',
    ),
  );
  const [savedSlugs, setSavedSlugs] = useState<string[]>(loadSavedSlugs);

  const [education, setEducation] = useState<EducationLevel>(() =>
    readUrlEnumParam(
      initSearch,
      'edu',
      [
        'highschool',
        'college2_related',
        'college2_unrelated',
        'college3_related',
        'univ4_related',
        'univ4_unrelated',
      ] as const,
      'univ4_unrelated',
    ),
  );
  const [workMonths, setWorkMonths] = useState<number>(() =>
    readUrlNumberParam(initSearch, 'months', 12),
  );
  const [creditPoints, setCreditPoints] = useState<number>(() =>
    readUrlNumberParam(initSearch, 'credits', 0),
  );
  const [courseFee, setCourseFee] = useState<number>(() =>
    readUrlNumberParam(initSearch, 'cfee', 1_200_000),
  );
  const [kdcTier, setKdcTier] = useState<KdcSupportTier>(() =>
    readUrlEnumParam(
      initSearch,
      'kdc',
      ['general', 'package_basic', 'package_low'] as const,
      'general',
    ),
  );
  const [kdtFlag, setKdtFlag] = useState<'no' | 'yes'>(() =>
    readUrlEnumParam(initSearch, 'kdt', ['no', 'yes'] as const, 'no'),
  );
  const kdcRes = useMemo(
    () =>
      calculateNaeilBaeumCopay({
        courseFeeKrw: courseFee,
        tier: kdcTier,
        isNationalStrategic: kdtFlag === 'yes',
      }),
    [courseFee, kdcTier, kdtFlag],
  );

  useEffect(() => {
    const onPop = () => setRoute(parseRoute());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (nextMode: RouteMode, path: string, slug: string | null = null) => {
    setRoute({ mode: nextMode, slug });
    if (typeof window !== 'undefined') {
      navigateMountPath(path, import.meta.env.BASE_URL);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const toggleBookmark = (slug: string) => {
    setSavedSlugs((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      try {
        window.localStorage.setItem(BOOKMARK_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const effectiveTierFilter =
    tierFilter === 'saved' && savedSlugs.length === 0 ? 'all' : tierFilter;

  const enrichedCerts = useMemo(() => {
    return NATIONAL_CERTS.map((cert) => {
      const upcoming =
        cert.rounds.find((r) => {
          const d = computeDaysUntil(r.writtenApplyEnd, nowMs);
          return d === null || d >= 0;
        }) ?? cert.rounds[0]!;
      const dday = computeDaysUntil(upcoming.writtenApplyStart, nowMs);
      const ddayLabel =
        upcoming.writtenApplyStart === '2026-12-01'
          ? '상시 접수중'
          : dday === null
            ? upcoming.writtenApplyStart
            : dday <= 0
              ? '접수 진행중'
              : `D-${dday}`;
      return {
        cert,
        upcoming,
        dday: dday ?? 999,
        ddayLabel,
      };
    }).sort((a, b) => a.dday - b.dday);
  }, [nowMs]);

  const filteredCerts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enrichedCerts.filter(({ cert }) => {
      if (effectiveTierFilter === 'saved' && !savedSlugs.includes(cert.slug)) {
        return false;
      }
      if (
        effectiveTierFilter !== 'all' &&
        effectiveTierFilter !== 'saved' &&
        cert.tier !== effectiveTierFilter
      ) {
        return false;
      }
      if (!q) return true;
      const hay = `${cert.name} ${cert.shortAliases.join(' ')} ${cert.tierLabel} ${cert.agency}`.toLowerCase();
      return hay.includes(q);
    });
  }, [enrichedCerts, effectiveTierFilter, savedSlugs, query]);

  const detailItem: NationalCertItem = useMemo(() => {
    if (!route.slug) return NATIONAL_CERTS[0]!;
    return (
      NATIONAL_CERTS.find((c) => c.slug === route.slug) ?? NATIONAL_CERTS[0]!
    );
  }, [route.slug]);

  const eligResult = useMemo(
    () =>
      evaluateEngineerEligibility({
        education,
        workMonths,
        creditBankPoints: creditPoints,
      }),
    [education, workMonths, creditPoints],
  );

  const origin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${(import.meta.env.BASE_URL || '/').replace(/^\./, '').replace(/\/+$/, '')}`
      : 'https://fruitsbasket.kr/cert';

  const seoMeta = useMemo(() => {
    if (route.mode === 'detail') {
      return {
        route: `cert/${detailItem.slug}`,
        title: `${detailItem.name} 시험일정 · 원서접수일 · 합격률 · 응시료 총정리 | 국가자격증 알리미`,
        description: `${detailItem.name}(${detailItem.tierLabel}) 회차별 필기·실기 원서접수 기간, 시험일, 합격자 발표일, 평균 합격률(필기 ${detailItem.writtenPassRatePct}%), 응시료와 응시자격 요건을 확인하세요.`,
        faqs: [
          {
            question: `${detailItem.name} 응시자격 요건은 어떻게 되나요?`,
            answer: `${detailItem.eligibilitySummary} (시행기관: ${detailItem.agency})`,
          },
          {
            question: `${detailItem.name} 응시료와 평균 합격률은 얼마인가요?`,
            answer: `필기 응시료는 ${formatWithCommas(detailItem.writtenFeeKrw)}원(평균 합격률 ${detailItem.writtenPassRatePct}%)${detailItem.practicalFeeKrw > 0 ? `, 실기 응시료는 ${formatWithCommas(detailItem.practicalFeeKrw)}원(평균 합격률 ${detailItem.practicalPassRatePct}%)` : '이며 필기 단일 검정으로 진행'}됩니다.`,
          },
        ],
      };
    }
    if (route.mode === 'verify') {
      return {
        route: 'verify',
        title:
          '민간자격증 국가공인 진위 조회 · 국민내일배움카드 국비지원 자부담 계산기',
        description:
          '자격기본법 제19조 기준 취업 우대 국가공인 민간자격 12종(SQLD·ADsP·전산세무·TAT·매경TEST·리눅스마스터 등)을 확인하고 내일배움카드 국비지원 자부담금을 계산합니다.',
        faqs: [
          {
            question: '국가공인 민간자격과 일반 등록민간자격은 무엇이 다른가요?',
            answer:
              '등록민간자격은 결격사유만 없으면 등록할 수 있으나, 국가공인 민간자격은 자격기본법 제19조에 따라 정부 주무부처가 엄격히 심사해 국가자격에 준하는 공신력과 학점은행제 학점 인정 혜택을 부여한 상위 0.2% 자격입니다.',
          },
          {
            question: '국민내일배움카드 기본 국비지원 한도는 얼마인가요?',
            answer:
              '5년간 기본 300만 원이 지원되며, 국민취업지원제도 참여자 및 저소득 계층 등은 최대 500만 원까지 지원 한도가 확대됩니다.',
          },
        ],
      };
    }
    if (route.mode === 'check') {
      return {
        route: 'check',
        title:
          '기사 · 산업기사 응시자격 계산기 — 학력·실무경력·학점은행제 41/106학점 자가진단',
        description:
          '국가기술자격법 시행령 기준 비전공 대졸·전문대졸·고졸 수험생의 기사·산업기사 응시 가능 여부와 부족한 경력 개월수·학점은행제 학점을 즉시 계산합니다.',
        faqs: [
          {
            question: '4년제 대학교 비전공 졸업자도 기사 시험에 바로 응시할 수 있나요?',
            answer:
              '비전공 4년제 대졸자는 동일·유사 실무경력 4년 이상을 갖추거나, 학점은행제 타전공 학위과정으로 관련 전공 48학점을 이수하면 기사 필기시험 응시자격이 충족됩니다.',
          },
          {
            question: '학점은행제로 산업기사와 기사 응시자격을 갖추려면 각각 몇 학점이 필요한가요?',
            answer:
              '국가기술자격법 시행령 기준 산업기사는 41학점 이상, 기사는 106학점 이상 인정받으면 관련학과 졸업예정자와 동등하게 응시할 수 있습니다.',
          },
        ],
      };
    }
    return {
      route: '',
      title:
        '국가자격증 시험일정 · 원서접수 알리미 — 큐넷 기사·기능사·컴활·한국사 D-Day & 합격률',
      description:
        '전기기사·산업안전기사·정보처리기사·지게차운전기능사·컴활·한국사능력검정·공인중개사 등 주요 국가자격증 원서접수 D-Day, 시험일, 합격률, 응시료와 응시자격 계산기를 제공합니다.',
      faqs: [
        {
          question: '큐넷 정기 기사·기능사 원서접수는 첫날 몇 시에 시작하나요?',
          answer:
            '한국산업인력공단(큐넷) 국가기술자격 정기검정 원서접수는 접수 시작일 오전 10:00부터 마감일 오후 18:00까지 진행되며, 인기 고사장은 첫날 오전에 조기 마감될 수 있습니다.',
        },
        {
          question: '컴퓨터활용능력(컴활) 시험은 언제 접수하고 성적은 언제 발표되나요?',
          answer:
            '대한상공회의소 상시검정으로 연중 수시 개설되며, 시험일 기준 4일 전까지 온라인 접수가 가능하고 필기 결과는 익일 오전 10시, 실기 결과는 시험일로부터 2주 후 금요일에 발표됩니다.',
        },
      ],
    };
  }, [route.mode, detailItem]);

  useDocumentSeo({
    siteOrigin: 'https://fruitsbasket.kr/cert',
    route: seoMeta.route,
    title: seoMeta.title,
    description: seoMeta.description,
  });

  const adSenseClient = import.meta.env.VITE_ADSENSE_CLIENT as string | undefined;
  const adSenseSlot = import.meta.env.VITE_ADSENSE_SLOT as string | undefined;

  const headerNode = (
    <header className="cs-header">
      <EndorsedBrandTitle title="국가자격증 시험일정 · 원서접수 알리미" />
    </header>
  );

  const navNode = (
    <nav className="cs-nav" aria-label="자격증 메뉴 선택">
      <button
        type="button"
        aria-current={route.mode === 'schedule' || route.mode === 'detail' ? 'page' : undefined}
        className={
          route.mode === 'schedule' || route.mode === 'detail'
            ? 'cs-nav-tab cs-nav-tab--active'
            : 'cs-nav-tab'
        }
        onClick={() => navigate('schedule', '/')}
      >
        시험일정 · 원서접수 D-Day
      </button>
      <button
        type="button"
        aria-current={route.mode === 'check' ? 'page' : undefined}
        className={
          route.mode === 'check' ? 'cs-nav-tab cs-nav-tab--active' : 'cs-nav-tab'
        }
        onClick={() => navigate('check', '/check')}
      >
        기사 · 산업기사 응시자격 계산기
      </button>
      <button
        type="button"
        aria-current={route.mode === 'verify' ? 'page' : undefined}
        className={
          route.mode === 'verify' ? 'cs-nav-tab cs-nav-tab--active' : 'cs-nav-tab'
        }
        onClick={() => navigate('verify', '/verify')}
      >
        국가공인 민간자격 · 국비지원 계산
      </button>
    </nav>
  );

  const footerNode = (
    <>
      <StatutoryPracticalSection
        sectionTitle="응시자격 서류 · 내일배움카드 주의사항"
        printTitle="국가기술자격 시험일정 · 응시자격 점검 명세서"
        printSummaryItems={[
          {
            label: '조회 메뉴',
            value:
              route.mode === 'detail'
                ? `${detailItem.name} 상세 일정`
                : route.mode === 'check'
                  ? '기사·산업기사 응시자격 자가진단'
                  : route.mode === 'verify'
                    ? '국가공인 민간자격 · 국비지원 계산'
                    : '전체 국가자격증 원서접수 일정',
          },
          { label: '주관 법령', value: '국가기술자격법 시행령 제12조의2' },
        ]}
        {...buildCertPracticalKit({
          mode: route.mode,
          focusName: route.mode === 'detail' ? detailItem.name : undefined,
        })}
      />
      <SeoFaqSection items={seoMeta.faqs} />
      <DualAdSlot
        adSenseClient={adSenseClient}
        adSenseSlot={adSenseSlot}
        placement="footer-banner"
      />
      <BusinessLegalFooter
        serviceName="국가자격증 시험일정 · 원서접수 알리미"
        currentServiceId="cert"
        displayMode="ad-free"
        isGovernmentRelated
        disclaimerText="본 서비스는 한국산업인력공단(큐넷)·대한상공회의소 등 시험 시행기관을 대표하거나 대행하지 않는 민간 독립 안내 도구입니다. 원서접수 시작 시각(통상 10:00), 응시자격 서류심사 및 시행계획 변경 공고는 반드시 해당 주관기관 공식 홈페이지에서 최종 확인해 주세요."
        officialSources={[
          { name: '큐넷(한국산업인력공단)', url: 'https://www.q-net.or.kr' },
          { name: '대한상공회의소 자격평가', url: 'https://license.korcham.net' },
          { name: '한국사능력검정시험', url: 'https://www.historyexam.go.kr' },
          { name: '데이터자격검정(SQLD·빅분기)', url: 'https://www.dataq.or.kr' },
        ]}
      />
    </>
  );

  if (route.mode === 'detail') {
    const nextRound = detailItem.rounds[0];
    const isSavedCert = savedSlugs.includes(detailItem.slug);
    const relatedCerts = NATIONAL_CERTS.filter(
      (c) => c.tier === detailItem.tier && c.slug !== detailItem.slug,
    ).slice(0, 4);

    return (
      <AppKitThemeProvider brand={CERT_BRAND} mode="light" lang="ko">
        <div className="ak-page-container">
          <div className="ak-page-top">
            {headerNode}
            {navNode}
          </div>

          <article className="cs-detail-wrap">
            <div className="cs-detail-topbar">
              <button
                type="button"
                className="cs-back-btn"
                onClick={() => navigate('schedule', '/')}
              >
                ← 전체 자격증 일정 목록
              </button>
              <ShareResultBar
                compact
                title={`${detailItem.name} 시험일정 · 원서접수 안내`}
                summaryText={`[국가자격증 알리미] ${detailItem.name} | ${nextRound?.roundLabel ?? ''} 필기원서 ${nextRound?.writtenApplyStart ?? ''}`}
                shareUrl={`${origin}/cert/${detailItem.slug}`}
              />
            </div>

            <header className="cs-detail-head">
              <div className="cs-tag-row">
                <span className="cs-tag">{detailItem.tierLabel}</span>
                <span className="cs-tag">{detailItem.agency}</span>
                <span className="cs-tag cs-tag--strong">
                  필기 합격률 {detailItem.writtenPassRatePct}%
                </span>
              </div>
              <h1 className="cs-detail-title">{detailItem.name}</h1>
            </header>

            <section className="cs-summary-grid" aria-label="핵심 검정 요강">
              <div className="cs-summary-cell">
                <span className="cs-summary-label">다음 회차 원서접수</span>
                <strong className="cs-summary-val">
                  {nextRound
                    ? `${nextRound.writtenApplyStart} ~ ${nextRound.writtenApplyEnd}`
                    : '연중 공고 확인'}
                </strong>
                <span className="cs-summary-sub">
                  {nextRound
                    ? `${nextRound.roundLabel} · 필기시험 ${nextRound.writtenExamDate}`
                    : detailItem.agency}
                </span>
              </div>
              <div className="cs-summary-cell">
                <span className="cs-summary-label">필기 · 실기 응시료</span>
                <strong className="cs-summary-val">
                  필기 {formatWithCommas(detailItem.writtenFeeKrw)}원
                  {detailItem.practicalFeeKrw > 0
                    ? ` · 실기 ${formatWithCommas(detailItem.practicalFeeKrw)}원`
                    : ''}
                </strong>
                <span className="cs-summary-sub">
                  {detailItem.practicalFeeKrw > 0
                    ? `합계 ${formatWithCommas(detailItem.writtenFeeKrw + detailItem.practicalFeeKrw)}원`
                    : '필기 단일 검정 종목'}
                </span>
              </div>
              <div className="cs-summary-cell">
                <span className="cs-summary-label">평균 합격률</span>
                <strong className="cs-summary-val">
                  필기 {detailItem.writtenPassRatePct}%
                  {detailItem.practicalPassRatePct > 0
                    ? ` · 실기 ${detailItem.practicalPassRatePct}%`
                    : ''}
                </strong>
                <span className="cs-summary-sub">최근 정기·상시 검정 통계 기준</span>
              </div>
              <div className="cs-summary-cell">
                <span className="cs-summary-label">시행 · 접수 기관</span>
                <strong className="cs-summary-val">{detailItem.agency}</strong>
                <span className="cs-summary-sub">접수 첫날 오전 10:00 고사장 선착순 배정</span>
              </div>
            </section>

            <section className="cs-section-card">
              <ResponsiveDataTable
                caption={`${detailItem.name} 정기·상시 검정 시행 일정표`}
                rows={detailItem.rounds}
                getRowKey={(r) => r.roundLabel}
                primaryTitle={(r) => r.roundLabel}
                primaryValue={(r) => `접수 ${r.writtenApplyStart}`}
                columns={[
                  {
                    key: 'round',
                    header: '회차 구분',
                    render: (r) => r.roundLabel,
                    subRender: (r) =>
                      `필기접수 ${r.writtenApplyStart} ~ ${r.writtenApplyEnd}`,
                  },
                  {
                    key: 'wExam',
                    header: '필기 시험일',
                    render: (r) => r.writtenExamDate,
                  },
                  {
                    key: 'pExam',
                    header: '실기 시험일',
                    render: (r) => r.practicalExamDate,
                  },
                  {
                    key: 'pass',
                    header: '최종 발표일',
                    align: 'end',
                    render: (r) => r.finalPassDate,
                  },
                ]}
              />
            </section>

            <section className="cs-section-card">
              <h2 className="cs-section-title">응시자격 요건 · 원서접수 체크포인트</h2>
              <p className="cs-hero-sub">
                <strong>응시자격:</strong> {detailItem.eligibilitySummary}
              </p>
              <p className="cs-hero-sub">{detailItem.tipSummary}</p>
              <div className="cs-chip-row">
                <button
                  type="button"
                  className="ak-btn ak-btn--secondary"
                  onClick={() => navigate('check', '/check')}
                >
                  내 기사 · 산업기사 응시자격 1분 계산하기 →
                </button>
              </div>
            </section>

            {relatedCerts.length > 0 ? (
              <section className="cs-section-card">
                <h2 className="cs-section-title">같은 등급 주요 국가자격증</h2>
                <ul className="cs-related-list">
                  {relatedCerts.map((rc) => (
                    <li key={rc.slug}>
                      <a
                        href={joinMountPath(`/cert/${rc.slug}`, import.meta.env.BASE_URL)}
                        className="cs-related-link"
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                            return;
                          }
                          e.preventDefault();
                          navigate('detail', `/cert/${rc.slug}`, rc.slug);
                        }}
                      >
                        <span className="cs-related-title">{rc.name}</span>
                        <span className="cs-related-meta">
                          {rc.agency} · 필기 합격률 {rc.writtenPassRatePct}%
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </article>

          <div className="ak-page-bottom">{footerNode}</div>
          <ActionBar
            secondaryLabel={isSavedCert ? '저장됨 해제' : '관심 자격증 저장'}
            onSecondary={() => toggleBookmark(detailItem.slug)}
            primaryLabel={`${detailItem.agency} 공식 원서접수 바로가기 ↗`}
            onPrimary={() => {
              window.open(detailItem.officialUrl, '_blank', 'noopener,noreferrer');
            }}
          />
        </div>
      </AppKitThemeProvider>
    );
  }

  if (route.mode === 'check') {
    const controlsCheck = (
      <div className="cs-form-stack">
        <div className="ak-seg-field">
          <span className="ak-seg-label">최종 학력 · 전공 구분</span>
          <div
            className="ak-seg-group ak-seg-group--2col"
            role="group"
            aria-label="최종 학력 및 전공 계열 선택"
          >
            {(
              [
                { value: 'univ4_unrelated', label: '4년제 비전공' },
                { value: 'univ4_related', label: '4년제 관련학과' },
                { value: 'college2_related', label: '2년제 관련학과' },
                { value: 'college3_related', label: '3년제 관련학과' },
                { value: 'college2_unrelated', label: '전문대 비전공' },
                { value: 'highschool', label: '고졸 이하' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={education === opt.value}
                className={
                  education === opt.value
                    ? 'ak-seg-btn ak-seg-btn--active'
                    : 'ak-seg-btn'
                }
                onClick={() => setEducation(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <MoneyInput
          label="동일·유사 분야 실무경력 개월수"
          unitSuffix="개월"
          showKoreanWords={false}
          value={workMonths}
          onChange={setWorkMonths}
          helpText="4대보험 가입 증명 또는 경력증명서 발급이 가능한 개월수를 입력해 주세요."
          presets={[
            { label: '+12개월(1년)', delta: 12 },
            { label: '+24개월(2년)', delta: 24 },
          ]}
        />
        <MoneyInput
          label="학점은행제 보유(예정) 학점"
          unitSuffix="학점"
          showKoreanWords={false}
          value={creditPoints}
          onChange={setCreditPoints}
          helpText="산업기사 41학점 · 기사 106학점(4년제 대졸 타전공 48학점) 기준이에요."
          presets={[
            { label: '+41학점(산기)', delta: 41 },
            { label: '+48학점(타전공)', delta: 48 },
          ]}
        />
      </div>
    );

    const heroCheck = (
      <section className="ak-hero-compact" aria-live="polite">
        <div className="ak-hero-compact-copy">
          <span className="ak-hero-compact-kicker">
            국가기술자격법 시행령 기준 응시 가능 판정
          </span>
          <strong className="ak-hero-compact-value">
            기사 {eligResult.canTakeEngineer ? '응시 가능' : '보완 필요'} · 산업기사{' '}
            {eligResult.canTakeIndEngineer ? '응시 가능' : '보완 필요'}
          </strong>
          <span className="ak-hero-compact-sub">
            {eligResult.engineerShortfallNote}
          </span>
        </div>
        <ShareResultBar
          compact
          title="기사 · 산업기사 응시자격 자가진단 결과"
          summaryText={`[국가자격증 알리미] 경력 ${workMonths}개월 · 학점은행 ${creditPoints}학점 → 기사 ${eligResult.canTakeEngineer ? '가능' : '보완 필요'} / 산업기사 ${eligResult.canTakeIndEngineer ? '가능' : '보완 필요'}`}
          shareUrl={buildShareableUrl(`${origin}/check`, {
            edu: education,
            months: workMonths,
            credits: creditPoints,
          })}
        />
      </section>
    );

    const detailCheck = (
      <>
        <section className="cs-section-card">
          <ResponsiveDataTable
            caption="국가기술자격법 시행령 기준 등급별 핵심 응시자격 요약표"
            rows={ELIGIBILITY_RULE_TABLE}
            getRowKey={(r) => r.grade}
            primaryTitle={(r) => r.grade}
            primaryValue={(r) => r.creditReq}
            columns={[
              {
                key: 'grade',
                header: '자격 등급',
                render: (r) => r.grade,
                subRender: (r) => r.eduReq,
              },
              {
                key: 'work',
                header: '순수 실무경력',
                align: 'end',
                render: (r) => r.workReq,
              },
              {
                key: 'credit',
                header: '학점은행 기준',
                align: 'end',
                render: (r) => r.creditReq,
              },
            ]}
          />
        </section>
        <StepBreakdown
          steps={eligResult.steps}
          sources={[
            {
              label: '국가기술자격법 시행령 제12조의2 및 [별표 4의2] 응시자격 기준',
              url: 'https://www.law.go.kr/법령/국가기술자격법시행령',
              effectiveNote: '큐넷 마이페이지 응시자격 자가진단 사전 확인 필수',
            },
          ]}
          excludedNote="관련학과 인정 여부와 세부 직무경력 인정 범위는 졸업대학 학과코드 및 경력증명서 담당업무 기재 내용에 따라 한국산업인력공단 서류심사에서 최종 확정돼요."
        />
      </>
    );

    return (
      <AppKitThemeProvider brand={CERT_BRAND} mode="light" lang="ko">
        <ResponsiveSplitShell
          header={headerNode}
          nav={navNode}
          controls={controlsCheck}
          heroResult={heroCheck}
          inlineAd={
            <DualAdSlot
              adSenseClient={adSenseClient}
              adSenseSlot={adSenseSlot}
              placement="result-inline"
            />
          }
          detail={detailCheck}
          footer={footerNode}
        />
      </AppKitThemeProvider>
    );
  }

  if (route.mode === 'verify') {
    const heroVerify = (
      <section className="ak-hero-compact" aria-live="polite">
        <div className="ak-hero-compact-copy">
          <span className="ak-hero-compact-kicker">
            국민내일배움카드 국비지원 · 국가공인 민간자격 판독
          </span>
          <strong className="ak-hero-compact-value">
            실제 본인부담금 {formatWithCommas(kdcRes.selfPayKrw)}원 (국비 -
            {formatWithCommas(kdcRes.govSubsidyKrw)}원)
          </strong>
          <span className="ak-hero-compact-sub">
            총 수강료 {formatWithCommas(courseFee)}원 기준 자부담률 {kdcRes.selfPayRatePct}% · 수강 후 카드 잔액{' '}
            {formatWithCommas(kdcRes.cardRemainingAfterKrw)}원
          </span>
        </div>
        <ShareResultBar
          compact
          title="국민내일배움카드 국비지원 자부담 계산 결과"
          summaryText={`[국비지원 자격증 계산기] 훈련비 ${formatWithCommas(courseFee)}원 → 국비지원 -${formatWithCommas(kdcRes.govSubsidyKrw)}원 / 본인부담 ${formatWithCommas(kdcRes.selfPayKrw)}원`}
          shareUrl={buildShareableUrl(`${origin}/verify`, {
            cfee: courseFee,
            kdc: kdcTier,
            kdt: kdtFlag,
          })}
        />
      </section>
    );

    const controlsVerify = (
      <div className="cs-form-stack">
        <MoneyInput
          label="희망 학원 · 인강 총 훈련비"
          value={courseFee}
          onChange={setCourseFee}
          presets={[
            { label: '+50만', delta: 500_000 },
            { label: '+100만', delta: 1_000_000 },
          ]}
        />
        <div className="ak-seg-field">
          <span className="ak-seg-label">내일배움카드 참여 유형</span>
          <div className="ak-seg-group ak-seg-group--3col" role="group" aria-label="참여 유형">
            {(
              [
                { value: 'general', label: '일반(30%)' },
                { value: 'package_basic', label: '국취II(15%)' },
                { value: 'package_low', label: '국취I·취약(0%)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={kdcTier === opt.value}
                className={
                  kdcTier === opt.value
                    ? 'ak-seg-btn ak-seg-btn--active'
                    : 'ak-seg-btn'
                }
                onClick={() => setKdcTier(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
        <div className="ak-seg-field">
          <span className="ak-seg-label">K-디지털 트레이닝 · 국가전략직종 특례</span>
          <div className="ak-seg-group ak-seg-group--2col" role="group" aria-label="전략직종 여부">
            <button
              type="button"
              aria-pressed={kdtFlag === 'no'}
              className={
                kdtFlag === 'no' ? 'ak-seg-btn ak-seg-btn--active' : 'ak-seg-btn'
              }
              onClick={() => setKdtFlag('no')}
            >
              일반 국비과정
            </button>
            <button
              type="button"
              aria-pressed={kdtFlag === 'yes'}
              className={
                kdtFlag === 'yes' ? 'ak-seg-btn ak-seg-btn--active' : 'ak-seg-btn'
              }
              onClick={() => setKdtFlag('yes')}
            >
              KDT · 전략직종(전액)
            </button>
          </div>
        </div>
      </div>
    );

    const detailVerify = (
      <>
        <section className="cs-section-card">
          <ResponsiveDataTable
            caption="취업 · 학점인정 우대 주요 국가공인 민간자격 12종 진위 요약표"
            rows={ACCREDITED_PRIVATE_CERTS}
            getRowKey={(r) => r.slug}
            primaryTitle={(r) => r.name}
            primaryValue={(r) => r.statusLabel}
            columns={[
              {
                key: 'name',
                header: '국가공인 민간자격 종목',
                render: (r) => r.name,
                subRender: (r) => `${r.organizer} · ${r.subNote}`,
              },
              {
                key: 'min',
                header: '공인 주무부처',
                render: (r) => r.ministry,
              },
              {
                key: 'status',
                header: '공인 구분',
                align: 'end',
                render: (r) => r.statusLabel,
              },
            ]}
          />
        </section>
        <StepBreakdown
          steps={kdcRes.steps}
          sources={[
            {
              label: '한국직업능력연구원 민간자격정보서비스 (pqi.or.kr 국가공인 현황 전수 조회)',
              url: 'https://www.pqi.or.kr',
            },
            {
              label: '고용24 (구 HRD-Net) 국민내일배움카드 훈련과정 및 실제 자부담률 조회',
              url: 'https://www.work24.go.kr',
            },
          ]}
          excludedNote="직종별 평균 취업률에 따라 일반 과정 자비부담률(15%~55%)이 과정마다 다르게 책정되므로 정확한 수강 결제 금액은 고용24(work24.go.kr)에서 확인해 주세요."
        />
      </>
    );

    return (
      <AppKitThemeProvider brand={CERT_BRAND} mode="light" lang="ko">
        <ResponsiveSplitShell
          header={headerNode}
          nav={navNode}
          controls={controlsVerify}
          heroResult={heroVerify}
          inlineAd={
            <DualAdSlot
              adSenseClient={adSenseClient}
              adSenseSlot={adSenseSlot}
              placement="result-inline"
            />
          }
          detail={detailVerify}
          footer={footerNode}
        />
      </AppKitThemeProvider>
    );
  }

  // Default Route: Schedule & D-Day Radar
  const topUrgent = filteredCerts[0] ?? enrichedCerts[0]!;

  const tierSegmentOptions = [
    { value: 'all' as const, label: `전체(${NATIONAL_CERTS.length})` },
    { value: 'engineer' as const, label: '기사·산기' },
    { value: 'technician' as const, label: '기능사' },
    { value: 'office' as const, label: '컴활·한국사' },
    { value: 'professional' as const, label: '전문자격' },
    ...(savedSlugs.length > 0
      ? [{ value: 'saved' as const, label: `저장(${savedSlugs.length})` }]
      : []),
  ];

  const controlsSchedule = (
    <div className="cs-form-stack">
      <div>
        <label htmlFor="cert-search" className="cs-search-label">
          자격증 이름 · 약어 빠른 검색
        </label>
        <input
          id="cert-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="예: 전기기사, 산안기, 정처기, 지게차, 컴활"
          className="cs-search-input"
        />
      </div>

      <div>
        <span className="cs-search-label">원탭 인기 종목</span>
        <div className="cs-chip-row">
          {POPULAR_CHIPS.map((kw) => (
            <button
              key={kw}
              type="button"
              className={
                query === kw
                  ? 'cs-preset-chip cs-preset-chip--active'
                  : 'cs-preset-chip'
              }
              onClick={() => setQuery((prev) => (prev === kw ? '' : kw))}
            >
              {kw}
            </button>
          ))}
        </div>
      </div>

      <div className="ak-seg-field">
        <span className="ak-seg-label">자격 등급 분류</span>
        <div
          className="ak-seg-group ak-seg-group--2col"
          role="group"
          aria-label="자격 등급 분류 선택"
        >
          {tierSegmentOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              aria-pressed={effectiveTierFilter === opt.value}
              className={
                effectiveTierFilter === opt.value
                  ? 'ak-seg-btn ak-seg-btn--active'
                  : 'ak-seg-btn'
              }
              onClick={() => setTierFilter(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const heroSchedule = (
    <section className="ak-hero-compact" aria-live="polite">
      <div className="ak-hero-compact-copy">
        <span className="ak-hero-compact-kicker">
          접수 최우선 체크 · {topUrgent.upcoming.roundLabel}
        </span>
        <strong className="ak-hero-compact-value">
          {topUrgent.cert.name} ({topUrgent.ddayLabel})
        </strong>
        <span className="ak-hero-compact-sub">
          필기 원서접수: {topUrgent.upcoming.writtenApplyStart} ~{' '}
          {topUrgent.upcoming.writtenApplyEnd} · 시험일:{' '}
          {topUrgent.upcoming.writtenExamDate}
        </span>
      </div>
      <ShareResultBar
        compact
        title="국가자격증 시험일정 · 원서접수 D-Day"
        summaryText={`[국가자격증 알리미] ${topUrgent.cert.name} (${topUrgent.ddayLabel}) — 필기 원서접수 ${topUrgent.upcoming.writtenApplyStart}`}
        shareUrl={
          effectiveTierFilter === 'all'
            ? origin
            : buildShareableUrl(origin, { tier: effectiveTierFilter })
        }
      />
    </section>
  );

  const detailSchedule = (
    <section className="cs-section-card">
      <ResponsiveDataTable
        caption={`선택 조건 자격증 원서접수 D-Day · 합격률 비교표 (${filteredCerts.length}종)`}
        rows={filteredCerts}
        getRowKey={(r) => r.cert.slug}
        getRowHref={(r) => `/cert/${r.cert.slug}`}
        onSelectRow={(r) => navigate('detail', `/cert/${r.cert.slug}`, r.cert.slug)}
        primaryTitle={(r) => r.cert.name}
        primaryValue={(r) => r.ddayLabel}
        emptyMessage="일치하는 자격증이 없어요. 검색어를 지우거나 전체 분류를 선택해 보세요."
        actionHeader="관심"
        actionLabel={(r) =>
          savedSlugs.includes(r.cert.slug) ? '저장됨' : '저장'
        }
        isActionActive={(r) => savedSlugs.includes(r.cert.slug)}
        onAction={(r) => toggleBookmark(r.cert.slug)}
        columns={[
          {
            key: 'name',
            header: '자격증명',
            render: (r) => r.cert.name,
            subRender: (r) =>
              `${r.cert.tierLabel} · 필기 ${formatWithCommas(r.cert.writtenFeeKrw)}원`,
          },
          {
            key: 'apply',
            header: '원서접수 시작',
            render: (r) => r.upcoming.writtenApplyStart,
          },
          {
            key: 'dday',
            header: '접수 D-Day',
            align: 'end',
            render: (r) => r.ddayLabel,
          },
          {
            key: 'pass',
            header: '필기 합격률',
            align: 'end',
            render: (r) => `${r.cert.writtenPassRatePct}%`,
          },
        ]}
      />
    </section>
  );

  return (
    <AppKitThemeProvider brand={CERT_BRAND} mode="light" lang="ko">
      <ResponsiveSplitShell
        header={headerNode}
        nav={navNode}
        controls={controlsSchedule}
        heroResult={heroSchedule}
        inlineAd={
          <DualAdSlot
            adSenseClient={adSenseClient}
            adSenseSlot={adSenseSlot}
            placement="result-inline"
          />
        }
        detail={detailSchedule}
        footer={footerNode}
      />
    </AppKitThemeProvider>
  );
}
