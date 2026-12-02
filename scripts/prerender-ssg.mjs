import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  escapeHtmlAttr,
  injectSeoIntoHtmlTemplate,
  normalizeCanonicalUrl,
} from '../../app-kit/packages/core/src/seoEngine.ts';
import { NATIONAL_CERTS } from '../src/data/certData.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const SITE_ORIGIN = 'https://fruitsbasket.kr/cert';
const SITE_NAME = '국가자격증 시험일정 · 원서접수 알리미';
const TODAY = new Date().toISOString().slice(0, 10);

const pages = [
  {
    route: '',
    shortTitle: '국가자격증 시험일정 · 원서접수 D-Day',
    title:
      '국가자격증 시험일정 · 원서접수 알리미 — 큐넷 기사·기능사·컴활·한국사 D-Day & 합격률',
    description:
      '전기기사·산업안전기사·정보처리기사·지게차운전기능사·컴활·한국사능력검정·공인중개사 등 주요 국가자격증 원서접수 D-Day, 시험일, 합격률, 응시료와 응시자격 계산기를 제공합니다.',
    appCategory: 'EducationalApplication',
    faqs: [
      {
        question: '큐넷 정기 기사·기능사 원서접수는 첫날 몇 시에 시작하나요?',
        answer:
          '한국산업인력공단(큐넷) 국가기술자격 정기검정 원서접수는 접수 시작일 오전 10:00부터 마감일 오후 18:00까지 진행됩니다.',
      },
      {
        question: '비전공자도 기사·산업기사 시험에 응시할 수 있는지 바로 확인할 수 있나요?',
        answer:
          '네. 상단 [기사 · 산업기사 응시자격 계산기] 탭에서 최종 학력, 실무경력 개월수, 학점은행제 보유 학점을 선택하면 부족 요건을 즉시 진단해 드립니다.',
      },
    ],
    bodyHtml: `
      <main style="max-width:46rem;margin:0 auto;padding:24px 20px;line-height:1.65;">
        <h1>국가자격증 시험일정 · 원서접수 D-Day &amp; 합격률 조회</h1>
        <p>큐넷 정기 기사·산업기사·기능사, 대한상공회의소 상시검정(컴활), 한국사능력검정, 데이터자격(SQLD·빅분기), 공인중개사·사회복지사1급 원서접수 일정과 합격률을 한눈에 비교하세요.</p>
        <p><a href="/cert/check">→ 기사 · 산업기사 응시자격 1분 자가진단 계산기 바로가기</a></p>
        <ul>
          ${NATIONAL_CERTS.map(
            (c) =>
              `<li><a href="/cert/cert/${c.slug}">${escapeHtmlAttr(c.name)} 시험일정 · 원서접수 · 합격률 (${escapeHtmlAttr(c.tierLabel)})</a></li>`,
          ).join('')}
        </ul>
      </main>`,
  },
  {
    route: 'check',
    shortTitle: '기사 · 산업기사 응시자격 계산기',
    title:
      '기사 · 산업기사 응시자격 계산기 — 학력·실무경력·학점은행제 41/106학점 자가진단',
    description:
      '국가기술자격법 시행령 기준 비전공 대졸·전문대졸·고졸 수험생의 기사·산업기사 응시 가능 여부와 부족한 경력 개월수·학점은행제 학점을 즉시 계산합니다.',
    appCategory: 'EducationalApplication',
    faqs: [
      {
        question: '4년제 비전공 대졸자가 기사 응시자격을 가장 빠르게 갖추는 방법은 무엇인가요?',
        answer:
          '국가평생교육진흥원 학점은행제에서 타전공 학사 과정으로 관련 전공 48학점을 이수하거나 동일·유사 직무 실무경력 4년을 인정받으면 응시 가능합니다.',
      },
      {
        question: '고졸·전문대 비전공자의 산업기사·기사 학점은행제 기준 학점은 몇 점인가요?',
        answer:
          '산업기사는 41학점 이상, 기사는 106학점 이상 보유 시 관련학과 졸업예정자 자격으로 필기시험에 응시할 수 있습니다.',
      },
    ],
    bodyHtml: `
      <main style="max-width:46rem;margin:0 auto;padding:24px 20px;line-height:1.65;">
        <h1>기사 · 산업기사 응시자격 자가진단 계산기</h1>
        <p>국가기술자격법 시행령 제12조의2 [별표 4의2] 기준 최종 학력, 동일·유사 실무경력 개월수, 학점은행제 보유 학점(산업기사 41학점 · 기사 106학점 · 4년제 대졸 타전공 48학점)을 합산해 응시 가능 여부를 즉시 판정합니다.</p>
      </main>`,
  },
  {
    route: 'verify',
    shortTitle: '민간자격증 국가공인 조회 · 국비지원 계산기',
    title:
      '민간자격증 국가공인 진위 조회 · 국민내일배움카드 국비지원 자부담 계산기',
    description:
      '자격기본법 제19조 기준 취업 우대 국가공인 민간자격 12종(SQLD·ADsP·전산세무·TAT·매경TEST·리눅스마스터 등)을 확인하고 내일배움카드 국비지원 자부담금을 계산합니다.',
    appCategory: 'EducationalApplication',
    faqs: [
      {
        question: '국가공인 민간자격 여부는 어디서 공식 확인하나요?',
        answer:
          '한국직업능력연구원 민간자격정보서비스(pqi.or.kr)에서 자격기본법 제19조에 따른 정부 주무부처 국가공인 여부와 공인 유효기간을 확인할 수 있습니다.',
      },
    ],
    bodyHtml: `
      <main style="max-width:46rem;margin:0 auto;padding:24px 20px;line-height:1.65;">
        <h1>국가공인 민간자격 진위 조회 및 국민내일배움카드 국비지원 계산기</h1>
        <p>SQLD, ADsP, 전산세무회계, TAT/FAT, ERP정보관리사, 매경TEST, TESAT, 리눅스마스터, 네트워크관리사 2급 등 주요 국가공인 민간자격과 국비지원 자부담금을 확인하세요.</p>
        <p><a href="/cert/">← 국가자격증 시험일정 목록</a> · <a href="/cert/check">응시자격 계산기</a></p>
      </main>`,
  },
];

for (const cert of NATIONAL_CERTS) {
  pages.push({
    route: `cert/${cert.slug}`,
    shortTitle: `${cert.name} 시험일정 · 합격률`,
    title: `${cert.name} 시험일정 · 원서접수일 · 합격률 · 응시료 총정리 | 국가자격증 알리미`,
    description: `${cert.name}(${cert.tierLabel}) 회차별 필기·실기 원서접수 기간, 시험일, 합격자 발표일, 평균 합격률(필기 ${cert.writtenPassRatePct}%), 응시료와 응시자격 요건을 확인하세요.`,
    appCategory: 'EducationalApplication',
    faqs: [
      {
        question: `${cert.name} 응시자격 요건은 어떻게 되나요?`,
        answer: `${cert.eligibilitySummary} (시행기관: ${cert.agency})`,
      },
      {
        question: `${cert.name} 필기·실기 응시료와 평균 합격률은 얼마인가요?`,
        answer: `필기 응시료는 ${cert.writtenFeeKrw.toLocaleString('ko-KR')}원(평균 합격률 ${cert.writtenPassRatePct}%)${cert.practicalFeeKrw > 0 ? `, 실기 응시료는 ${cert.practicalFeeKrw.toLocaleString('ko-KR')}원(평균 합격률 ${cert.practicalPassRatePct}%)` : '이며 필기 단일 검정으로 시행'}됩니다.`,
      },
    ],
    bodyHtml: `
      <main style="max-width:46rem;margin:0 auto;padding:24px 20px;line-height:1.65;">
        <p><a href="/cert/">← 전체 국가자격증 시험일정 목록</a> · <a href="/cert/check">응시자격 계산기</a></p>
        <h1>${escapeHtmlAttr(cert.name)} 시험일정 · 원서접수 · 합격률 안내</h1>
        <p><strong>시행기관:</strong> ${escapeHtmlAttr(cert.agency)} | <strong>구분:</strong> ${escapeHtmlAttr(cert.tierLabel)}</p>
        <p><strong>응시자격:</strong> ${escapeHtmlAttr(cert.eligibilitySummary)}</p>
        <p><strong>응시료 및 합격률:</strong> 필기 ${cert.writtenFeeKrw.toLocaleString('ko-KR')}원 (합격률 ${cert.writtenPassRatePct}%)${cert.practicalFeeKrw > 0 ? ` / 실기 ${cert.practicalFeeKrw.toLocaleString('ko-KR')}원 (합격률 ${cert.practicalPassRatePct}%)` : ''}</p>
        <h2>회차별 원서접수 및 시험일정</h2>
        <ul>
          ${cert.rounds
            .map(
              (r) =>
                `<li>${escapeHtmlAttr(r.roundLabel)}: 필기접수 ${escapeHtmlAttr(r.writtenApplyStart)} ~ ${escapeHtmlAttr(r.writtenApplyEnd)} / 필기시험 ${escapeHtmlAttr(r.writtenExamDate)} / 최종발표 ${escapeHtmlAttr(r.finalPassDate)}</li>`,
            )
            .join('')}
        </ul>
        <p>${escapeHtmlAttr(cert.tipSummary)}</p>
      </main>`,
  });
}

for (const p of pages) {
  const cleanDesc = p.description.replaceAll("'", '');
  const html = injectSeoIntoHtmlTemplate(baseHtml, {
    siteOrigin: SITE_ORIGIN,
    siteName: SITE_NAME,
    route: p.route,
    title: p.title,
    description: cleanDesc,
    appCategory: 'EducationalApplication',
    faqs: p.faqs,
    bodyHtml: p.bodyHtml,
  });

  if (p.route) {
    const outDir = path.join(distDir, p.route);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  } else {
    fs.writeFileSync(path.join(distDir, 'index.html'), html, 'utf8');
  }
}

fs.writeFileSync(
  path.join(distDir, 'sitemap.xml'),
  buildSitemapXml(
    pages.map((r) => ({
      loc: normalizeCanonicalUrl(SITE_ORIGIN, r.route),
      lastmod: TODAY,
    })),
  ),
  'utf8',
);
fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  buildRobotsTxt({ siteOrigin: SITE_ORIGIN }),
  'utf8',
);
fs.writeFileSync(
  path.join(distDir, 'llms.txt'),
  buildLlmsTxt({
    siteName: SITE_NAME,
    siteOrigin: SITE_ORIGIN,
    tagline:
      '큐넷 국가기술자격·상시검정·전문자격 30종 원서접수 D-Day, 시험일, 합격률 및 기사·산업기사 응시자격 계산기',
    routes: pages.map((r) => ({
      url: normalizeCanonicalUrl(SITE_ORIGIN, r.route),
      title: r.shortTitle,
      summary: r.description,
    })),
  }),
  'utf8',
);

console.log(`SSG prerendered ${pages.length} static SEO routes + sitemap.xml + robots.txt + llms.txt.`);
