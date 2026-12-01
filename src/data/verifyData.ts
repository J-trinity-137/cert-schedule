import { formatKoreanWonWords, formatWithCommas } from '@trinity/app-kit-core';
import type { BreakdownStepRow } from '@trinity/app-kit-capacitor';

export type KdcSupportTier = 'general' | 'package_basic' | 'package_low';

export interface AccreditedPrivateCertRow {
  slug: string;
  name: string;
  organizer: string;
  ministry: string;
  field: 'it_data' | 'tax_acct' | 'biz_econ' | 'office';
  statusLabel: string;
  subNote: string;
}

/**
 * 자격기본법 제19조에 따라 주무부처가 공인한 대표 취업·실무 국가공인 민간자격 12종 (1행 = 1단일 종목)
 */
export const ACCREDITED_PRIVATE_CERTS: readonly AccreditedPrivateCertRow[] = [
  {
    slug: 'sqld',
    name: 'SQL개발자 (SQLD)',
    organizer: '한국데이터산업진흥원',
    ministry: '과학기술정보통신부 공인',
    field: 'it_data',
    statusLabel: '국가공인',
    subNote: '데이터베이스 SQL 설계·성능 최적화 · IT·금융권 공채 가점 다빈도',
  },
  {
    slug: 'adsp',
    name: '데이터분석 준전문가 (ADsP)',
    organizer: '한국데이터산업진흥원',
    ministry: '과학기술정보통신부 공인',
    field: 'it_data',
    statusLabel: '국가공인',
    subNote: '데이터 기획·통계 분석 입문 국가공인 자격 · 학점은행 10학점 인정',
  },
  {
    slug: 'linux-master-1',
    name: '리눅스마스터 1급 · 2급',
    organizer: '한국정보통신진흥협회(KAIT)',
    ministry: '과학기술정보통신부 공인',
    field: 'it_data',
    statusLabel: '국가공인',
    subNote: '리눅스 서버 운영·네트워크 실무 · 시스템엔지니어 기초 자격',
  },
  {
    slug: 'network-admin-2',
    name: '네트워크관리사 2급',
    organizer: '한국정보통신자격협회(ICQA)',
    ministry: '과학기술정보통신부 공인 (2급만 공인)',
    field: 'it_data',
    statusLabel: '국가공인(2급)',
    subNote: '주의: 2급은 국가공인이나 1급은 비공인 일반민간자격이므로 등급 구분 필수',
  },
  {
    slug: 'gtq-1',
    name: 'GTQ 그래픽기술자격 1급 · 2급',
    organizer: '한국생산성본부(KPC)',
    ministry: '산업통상자원부 공인',
    field: 'office',
    statusLabel: '국가공인',
    subNote: '포토샵 디자인 실무 실기 검정 (1·2급 국가공인, 3급은 등록민간)',
  },
  {
    slug: 'itq',
    name: 'ITQ 정보기술자격 (한글·엑셀·파워포인트)',
    organizer: '한국생산성본부(KPC)',
    ministry: '과학기술정보통신부 공인',
    field: 'office',
    statusLabel: '국가공인',
    subNote: 'OA 사무자동화 실무 작성 능력 평가 (A·B·C등급제)',
  },
  {
    slug: 'kclep-tax-2',
    name: '전산세무 1·2급 / 전산회계 1·2급',
    organizer: '한국세무사회',
    ministry: '기획재정부·국세청 소관 공인',
    field: 'tax_acct',
    statusLabel: '국가공인',
    subNote: '세무사 사무소·기업 재경팀 채용 필수 케이렙(KcLep) 실무 자격',
  },
  {
    slug: 'at-tat-fat',
    name: 'TAT(세무정보처리) · FAT(회계정보처리)',
    organizer: '한국공인회계사회',
    ministry: '금융위원회·국세청 소관 공인',
    field: 'tax_acct',
    statusLabel: '국가공인',
    subNote: '더존 Smart A 실무 프로그램 기반 회계·세무 국가공인 자격',
  },
  {
    slug: 'erp-info',
    name: 'ERP정보관리사 (인사·회계·생산·물류)',
    organizer: '한국생산성본부(KPC)',
    ministry: '산업통상자원부 공인 (1·2급)',
    field: 'tax_acct',
    statusLabel: '국가공인',
    subNote: '중견·중소기업 전사적자원관리(ERP) 시스템 운영 실무 자격',
  },
  {
    slug: 'maekyung-test',
    name: '매경TEST (경제·경영 이해력 인증)',
    organizer: '매일경제신문사',
    ministry: '기획재정부 공인 (우수·최우수)',
    field: 'biz_econ',
    statusLabel: '국가공인',
    subNote: '600점(우수) 이상 시 국가공인 인정 및 학점은행제 18~20학점 인정',
  },
  {
    slug: 'tesat',
    name: '한경 TESAT (경제이해력 검증시험)',
    organizer: '한국경제신문사',
    ministry: '기획재정부 공인 (3급 이상)',
    field: 'biz_econ',
    statusLabel: '국가공인',
    subNote: '금융공기업·은행권 필기 경제학 기초 대비 및 학점은행 14~20학점 인정',
  },
  {
    slug: 'intl-trade-specialist',
    name: '국제무역사 1급 · 외환전문역',
    organizer: '한국무역협회 · 한국금융연수원',
    ministry: '등록/공인 금융·무역 실무',
    field: 'biz_econ',
    statusLabel: '실무우대',
    subNote: '수출입 통관·신용장·외환 실무 핵심 자격 (pqi.or.kr 세부 공인여부 대조 권장)',
  },
];

export function calculateNaeilBaeumCopay(params: {
  courseFeeKrw: number;
  tier: KdcSupportTier;
  isNationalStrategic: boolean;
}): {
  govSubsidyKrw: number;
  selfPayKrw: number;
  selfPayRatePct: number;
  cardRemainingAfterKrw: number;
  steps: readonly BreakdownStepRow[];
} {
  const fee = Math.max(0, Math.floor(params.courseFeeKrw));
  const baseSelfRate = params.isNationalStrategic
    ? 0
    : params.tier === 'package_low'
      ? 0
      : params.tier === 'package_basic'
        ? 15
        : 30;

  const selfPayKrw = Math.round((fee * baseSelfRate) / 100 / 10) * 10;
  const govSubsidyKrw = Math.max(0, fee - selfPayKrw);
  const cardLimit = params.tier === 'general' ? 3_000_000 : 5_000_000;
  const cardRemainingAfterKrw = Math.max(0, cardLimit - govSubsidyKrw);

  const steps: BreakdownStepRow[] = [
    {
      label: '① 국민내일배움카드 5년 기본 지원 한도',
      formula:
        params.tier === 'general'
          ? '일반 참여자 기본 300만 원 한도'
          : '국민취업지원제도·저소득 우대 계층 최대 500만 원 한도',
      valueText: formatKoreanWonWords(cardLimit),
    },
    {
      label: `② 훈련과정 자비부담률 (${baseSelfRate}%)`,
      formula: params.isNationalStrategic
        ? 'K-디지털 트레이닝 · 국가기간·전략산업직종 (수강료 전액 지원 특례)'
        : `총 훈련비 ${formatWithCommas(fee)}원 × 자부담률 ${baseSelfRate}%`,
      valueText: `${formatWithCommas(selfPayKrw)}원`,
      tone: 'highlight',
    },
    {
      label: '③ 국비 차감 지원액 및 수강 후 카드 잔여 한도',
      formula: `한도 ${formatKoreanWonWords(cardLimit)} − 국비지원 ${formatWithCommas(govSubsidyKrw)}원`,
      valueText: `잔여 ${formatKoreanWonWords(cardRemainingAfterKrw)}`,
    },
  ];

  return {
    govSubsidyKrw,
    selfPayKrw,
    selfPayRatePct: baseSelfRate,
    cardRemainingAfterKrw,
    steps,
  };
}
