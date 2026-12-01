import type { BreakdownStepRow } from '@trinity/app-kit-capacitor';

export type CertTier = 'engineer' | 'technician' | 'office' | 'professional';

export interface CertRoundSchedule {
  roundLabel: string;
  writtenApplyStart: string;
  writtenApplyEnd: string;
  writtenExamDate: string;
  practicalApplyStart: string;
  practicalExamDate: string;
  finalPassDate: string;
}

export interface NationalCertItem {
  slug: string;
  name: string;
  shortAliases: readonly string[];
  tier: CertTier;
  tierLabel: string;
  agency: string;
  officialUrl: string;
  writtenFeeKrw: number;
  practicalFeeKrw: number;
  writtenPassRatePct: number;
  practicalPassRatePct: number;
  eligibilitySummary: string;
  tipSummary: string;
  rounds: readonly CertRoundSchedule[];
}

const QNET_ENGINEER_ROUNDS_2027: readonly CertRoundSchedule[] = [
  {
    roundLabel: '2027년 정기 기사 1회',
    writtenApplyStart: '2027-01-13',
    writtenApplyEnd: '2027-01-16',
    writtenExamDate: '2027-02-07 ~ 03-04',
    practicalApplyStart: '2027-03-24',
    practicalExamDate: '2027-04-19 ~ 05-07',
    finalPassDate: '2027-06-11',
  },
  {
    roundLabel: '2027년 정기 기사 2회',
    writtenApplyStart: '2027-04-14',
    writtenApplyEnd: '2027-04-17',
    writtenExamDate: '2027-05-10 ~ 05-30',
    practicalApplyStart: '2027-06-23',
    practicalExamDate: '2027-07-19 ~ 08-06',
    finalPassDate: '2027-09-10',
  },
  {
    roundLabel: '2027년 정기 기사 3회',
    writtenApplyStart: '2027-07-21',
    writtenApplyEnd: '2027-07-24',
    writtenExamDate: '2027-08-14 ~ 09-03',
    practicalApplyStart: '2027-09-22',
    practicalExamDate: '2027-10-23 ~ 11-12',
    finalPassDate: '2027-12-17',
  },
];

const QNET_TECH_ROUNDS_2027: readonly CertRoundSchedule[] = [
  {
    roundLabel: '2027년 정기 기능사 1회',
    writtenApplyStart: '2026-12-30',
    writtenApplyEnd: '2027-01-03',
    writtenExamDate: '2027-01-21 ~ 01-26',
    practicalApplyStart: '2027-02-11',
    practicalExamDate: '2027-03-15 ~ 04-02',
    finalPassDate: '2027-04-16',
  },
  {
    roundLabel: '2027년 정기 기능사 2회',
    writtenApplyStart: '2027-03-18',
    writtenApplyEnd: '2027-03-21',
    writtenExamDate: '2027-04-05 ~ 04-11',
    practicalApplyStart: '2027-04-28',
    practicalExamDate: '2027-05-31 ~ 06-18',
    finalPassDate: '2027-07-02',
  },
];

const ALWAYS_ON_CBT_ROUNDS: readonly CertRoundSchedule[] = [
  {
    roundLabel: '상시 CBT 접수 (매주 개설)',
    writtenApplyStart: '2026-12-01',
    writtenApplyEnd: '2026-12-31',
    writtenExamDate: '전국 상공회의소·큐넷 CBT 상시 시행',
    practicalApplyStart: '필기 합격 직후 상시 접수',
    practicalExamDate: '주 2~4회 상시 시행',
    finalPassDate: '필기 익일 10:00 / 실기 2주 후 금요일',
  },
];

export const NATIONAL_CERTS: readonly NationalCertItem[] = [
  {
    slug: 'electrician-engineer',
    name: '전기기사',
    shortAliases: ['전기', '전기기사', '공사기사'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 22600,
    writtenPassRatePct: 26.8,
    practicalPassRatePct: 24.3,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 순수 실무경력 4년 · 학점은행 106학점 이상',
    tipSummary: '선임 의무 법정 자격으로 시설·공기업·제조업 취업 수요 1위 종목이에요. CBT 원서접수 첫날 오전 10:00에 수도권 시험장이 조기 마감돼요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'industrial-safety-engineer',
    name: '산업안전기사',
    shortAliases: ['산안기', '산업안전', '안전관리자'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 34600,
    writtenPassRatePct: 51.2,
    practicalPassRatePct: 44.7,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 순수 실무경력 4년 · 학점은행 106학점 이상',
    tipSummary: '중대재해처벌법 시행 이후 건설·제조 전 업종 안전관리자 채용 필수 자격으로 인기가 가장 높아요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'info-processing-engineer',
    name: '정보처리기사',
    shortAliases: ['정처기', '정보처리', 'IT기사'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 22600,
    writtenPassRatePct: 56.4,
    practicalPassRatePct: 25.9,
    eligibilitySummary: '전공 무관 4년제 대학 졸업(예정)자 응시 가능 · 학점은행 106학점 이상',
    tipSummary: '전공 제한이 없어 비전공자도 4년제 졸업(예정)이면 바로 응시할 수 있으며, 공무원·공기업 IT 가산점 핵심 자격이에요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'fire-equipment-elec-engineer',
    name: '소방설비기사(전기분야)',
    shortAliases: ['소방전기', '소방설비기사', '쌍기사'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 22600,
    writtenPassRatePct: 45.8,
    practicalPassRatePct: 37.1,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 실무경력 4년 · 전기기사 취득 후 과목면제 연계 유리',
    tipSummary: '전기기사 취득자와 과목이 겹쳐 동시 취득 효율이 매우 높고 소방안전관리자 선임에 직결돼요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'fire-equipment-mech-engineer',
    name: '소방설비기사(기계분야)',
    shortAliases: ['소방기계', '소방쌍기사'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 22600,
    writtenPassRatePct: 41.3,
    practicalPassRatePct: 33.5,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 실무경력 4년 · 학점은행 106학점 이상',
    tipSummary: '소방설비기사(전기)와 함께 쌍기사로 취득하면 대형 건물·플랜트 방재실 연봉 협상력이 크게 올라가요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'construction-safety-engineer',
    name: '건설안전기사',
    shortAliases: ['건안기', '건설안전'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 34600,
    writtenPassRatePct: 48.6,
    practicalPassRatePct: 42.1,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 순수 실무경력 4년 · 학점은행 106학점 이상',
    tipSummary: '건설 현장 안전관리자 선임 자격으로 퇴직 후 중장년 재취업 수요도 매우 탄탄해요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'hazardous-materials-ind-engineer',
    name: '위험물산업기사',
    shortAliases: ['위험물', '위산기'],
    tier: 'engineer',
    tierLabel: '국가기술 · 산업기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 20800,
    writtenPassRatePct: 49.5,
    practicalPassRatePct: 46.2,
    eligibilitySummary: '관련학과 2·3년제 졸업(예정) · 실무경력 2년 · 학점은행 41학점 이상',
    tipSummary: '배터리·석유화학·반도체 생산직 및 대기업 오퍼레이터 채용 시 우대 1순위 자격이에요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'industrial-safety-ind-engineer',
    name: '산업안전산업기사',
    shortAliases: ['산안산기', '안전산업기사'],
    tier: 'engineer',
    tierLabel: '국가기술 · 산업기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 31200,
    writtenPassRatePct: 47.9,
    practicalPassRatePct: 43.8,
    eligibilitySummary: '관련학과 2·3년제 졸업(예정) · 실무경력 2년 · 학점은행 41학점 이상',
    tipSummary: '학점은행제 41학점만으로 비전공 고졸·전문대졸 직장인이 가장 빠르게 안전관리자 자격을 얻는 루트예요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'electrical-ind-engineer',
    name: '전기산업기사',
    shortAliases: ['전기산기', '전기산업기사'],
    tier: 'engineer',
    tierLabel: '국가기술 · 산업기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 20800,
    writtenPassRatePct: 28.4,
    practicalPassRatePct: 29.1,
    eligibilitySummary: '관련학과 2·3년제 졸업(예정) · 실무경력 2년 · 학점은행 41학점 이상',
    tipSummary: '전기안전관리자 선임 실무경력 요건을 빠르게 채울 수 있는 핵심 실무 자격이에요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'architectural-engineer',
    name: '건축기사',
    shortAliases: ['건축', '건축기사'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 22600,
    writtenPassRatePct: 33.7,
    practicalPassRatePct: 31.4,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 순수 실무경력 4년 · 학점은행 106학점 이상',
    tipSummary: '시공사·감리사·기술직 공무원 가산점 필수 자격이에요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'civil-engineer',
    name: '토목기사',
    shortAliases: ['토목', '토목기사'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 22600,
    writtenPassRatePct: 36.5,
    practicalPassRatePct: 38.2,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 순수 실무경력 4년 · 학점은행 106학점 이상',
    tipSummary: '도로·철도·수자원 공기업 및 토목직 공무원 지원자의 기본 자격이에요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'energy-management-engineer',
    name: '에너지관리기사',
    shortAliases: ['에관기', '보일러기사', '에너지관리'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 22600,
    writtenPassRatePct: 39.8,
    practicalPassRatePct: 35.6,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 실무경력 4년 · 학점은행 106학점 이상',
    tipSummary: '열사용기자재·대형 빌딩 기계설비유지관리자 선임 우대 자격이에요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'air-conditioning-engineer',
    name: '공조냉동기계기사',
    shortAliases: ['공조냉동', '냉동기계'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 22600,
    writtenPassRatePct: 38.1,
    practicalPassRatePct: 36.9,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 실무경력 4년 · 학점은행 106학점 이상',
    tipSummary: '데이터센터 항온항습·반도체 클린룸·기계설비유지관리자 선임 핵심 자격이에요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'water-environment-engineer',
    name: '수질환경기사',
    shortAliases: ['수질환경', '수질기사'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 39800,
    writtenPassRatePct: 40.2,
    practicalPassRatePct: 48.5,
    eligibilitySummary: '관련학과 4년제 졸업(예정) · 실무경력 4년 · 학점은행 106학점 이상',
    tipSummary: '환경기술인 법정 의무고용 제도로 제조업·환경공단 취업에 유리해요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'bigdata-analysis-engineer',
    name: '빅데이터분석기사',
    shortAliases: ['빅분기', '빅데이터'],
    tier: 'engineer',
    tierLabel: '국가기술 · 기사',
    agency: '한국데이터산업진흥원 (데이터자격검정)',
    officialUrl: 'https://www.dataq.or.kr',
    writtenFeeKrw: 17800,
    practicalFeeKrw: 40800,
    writtenPassRatePct: 49.1,
    practicalPassRatePct: 54.3,
    eligibilitySummary: '전공 무관 4년제 졸업(예정) · 전문대졸+실무 · 학점은행 106학점',
    tipSummary: 'Python/R 비대면 코딩 실기(단답형 폐지, 작업형 중심)로 금융권·공기업 디지털 직렬 가산점에 활용돼요.',
    rounds: [
      {
        roundLabel: '2027년 제14회 빅데이터분석기사',
        writtenApplyStart: '2027-02-24',
        writtenApplyEnd: '2027-02-28',
        writtenExamDate: '2027-04-03',
        practicalApplyStart: '2027-05-17',
        practicalExamDate: '2027-06-19',
        finalPassDate: '2027-07-09',
      },
    ],
  },
  {
    slug: 'sqld-developer',
    name: 'SQL개발자 (SQLD)',
    shortAliases: ['SQLD', 'SQL개발자', '데이터자격'],
    tier: 'office',
    tierLabel: '국가공인 · 데이터',
    agency: '한국데이터산업진흥원 (데이터자격검정)',
    officialUrl: 'https://www.dataq.or.kr',
    writtenFeeKrw: 50000,
    practicalFeeKrw: 0,
    writtenPassRatePct: 52.8,
    practicalPassRatePct: 0,
    eligibilitySummary: '학력 · 경력 · 나이 제한 없음 (누구나 응시 가능)',
    tipSummary: '필기 단일 시험만으로 국가공인 자격을 취득할 수 있어 기획자·마케터·개발자 모두 많이 응시해요.',
    rounds: [
      {
        roundLabel: '2027년 제64회 SQLD',
        writtenApplyStart: '2027-01-25',
        writtenApplyEnd: '2027-01-29',
        writtenExamDate: '2027-03-06',
        practicalApplyStart: '실기 없음 (필기 단일)',
        practicalExamDate: '-',
        finalPassDate: '2027-04-02',
      },
    ],
  },
  {
    slug: 'adsp-analyst',
    name: '데이터분석준전문가 (ADsP)',
    shortAliases: ['ADsP', '데이터분석준전문가'],
    tier: 'office',
    tierLabel: '국가공인 · 데이터',
    agency: '한국데이터산업진흥원 (데이터자격검정)',
    officialUrl: 'https://www.dataq.or.kr',
    writtenFeeKrw: 50000,
    practicalFeeKrw: 0,
    writtenPassRatePct: 57.4,
    practicalPassRatePct: 0,
    eligibilitySummary: '학력 · 경력 제한 없음 (필기 단일 검정)',
    tipSummary: '2~3주 단기 집중 학습으로 취득 가능한 국가공인 데이터 자격이에요.',
    rounds: [
      {
        roundLabel: '2027년 제52회 ADsP',
        writtenApplyStart: '2027-01-18',
        writtenApplyEnd: '2027-01-22',
        writtenExamDate: '2027-02-20',
        practicalApplyStart: '실기 없음 (필기 단일)',
        practicalExamDate: '-',
        finalPassDate: '2027-03-19',
      },
    ],
  },
  {
    slug: 'forklift-technician',
    name: '지게차운전기능사',
    shortAliases: ['지게차', '지게차기능사'],
    tier: 'technician',
    tierLabel: '국가기술 · 상시기능사',
    agency: '한국산업인력공단 (큐넷 상시)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 14500,
    practicalFeeKrw: 25200,
    writtenPassRatePct: 68.4,
    practicalPassRatePct: 49.2,
    eligibilitySummary: '응시자격 제한 없음 (단, 건설기계조종사면허 발급 시 1종 보통 운전면허 등 확인)',
    tipSummary: '물류센터·제조현장 구인 수요 1위 기능사 종목으로 큐넷 상시검정으로 연중 빠르게 취득할 수 있어요.',
    rounds: ALWAYS_ON_CBT_ROUNDS,
  },
  {
    slug: 'excavator-technician',
    name: '굴착기운전기능사',
    shortAliases: ['굴착기', '포크레인', '중장비'],
    tier: 'technician',
    tierLabel: '국가기술 · 상시기능사',
    agency: '한국산업인력공단 (큐넷 상시)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 14500,
    practicalFeeKrw: 27800,
    writtenPassRatePct: 67.1,
    practicalPassRatePct: 43.5,
    eligibilitySummary: '응시자격 제한 없음',
    tipSummary: '지게차운전기능사와 필기 출제 영역이 일부 겹쳐 중장비 복수 취득자가 많아요.',
    rounds: ALWAYS_ON_CBT_ROUNDS,
  },
  {
    slug: 'electrician-technician',
    name: '전기기능사',
    shortAliases: ['전기기능사', '전기기초'],
    tier: 'technician',
    tierLabel: '국가기술 · 기능사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 14500,
    practicalFeeKrw: 106200,
    writtenPassRatePct: 33.8,
    practicalPassRatePct: 69.5,
    eligibilitySummary: '학력 · 경력 제한 없음 (비전공 입문자 첫 자격증 추천)',
    tipSummary: '비전공자·중장년이 시설관리 직무로 진입할 때 가장 먼저 취득하는 알짜 기술 자격이에요.',
    rounds: QNET_TECH_ROUNDS_2027,
  },
  {
    slug: 'hazardous-materials-technician',
    name: '위험물기능사',
    shortAliases: ['위험물기능사', '위기'],
    tier: 'technician',
    tierLabel: '국가기술 · 기능사',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 14500,
    practicalFeeKrw: 17200,
    writtenPassRatePct: 54.6,
    practicalPassRatePct: 51.8,
    eligibilitySummary: '학력 · 경력 제한 없음 (실기도 필답형 CBT라 실험 부담 제로)',
    tipSummary: '실기가 작업형이 아닌 100% 필답형이라 독학 단기 합격률이 매우 높아요.',
    rounds: QNET_TECH_ROUNDS_2027,
  },
  {
    slug: 'korean-cuisine-technician',
    name: '한식조리기능사',
    shortAliases: ['한식조리', '조리기능사', '요리자격증'],
    tier: 'technician',
    tierLabel: '국가기술 · 상시기능사',
    agency: '한국산업인력공단 (큐넷 상시)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 14500,
    practicalFeeKrw: 26900,
    writtenPassRatePct: 45.2,
    practicalPassRatePct: 34.8,
    eligibilitySummary: '응시자격 제한 없음',
    tipSummary: '급식소·외식 창업·조리사 면허 발급의 기본 자격이며 매주 상시 시험이 열려요.',
    rounds: ALWAYS_ON_CBT_ROUNDS,
  },
  {
    slug: 'confectionery-technician',
    name: '제과기능사 · 제빵기능사',
    shortAliases: ['제과', '제빵', '제과제빵'],
    tier: 'technician',
    tierLabel: '국가기술 · 상시기능사',
    agency: '한국산업인력공단 (큐넷 상시)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 14500,
    practicalFeeKrw: 29500,
    writtenPassRatePct: 47.9,
    practicalPassRatePct: 38.6,
    eligibilitySummary: '응시자격 제한 없음 (내일배움카드 국비지원 과정 최다 개설)',
    tipSummary: '베이커리·카페 창업 준비생과 국비지원 훈련생 응시 인원 상위권 자격이에요.',
    rounds: ALWAYS_ON_CBT_ROUNDS,
  },
  {
    slug: 'computer-specialist-1',
    name: '컴퓨터활용능력 1급 · 2급',
    shortAliases: ['컴활', '컴활1급', '컴활2급', '대한상의'],
    tier: 'office',
    tierLabel: '국가기술 · 상시사무',
    agency: '대한상공회의소 자격평가사업단',
    officialUrl: 'https://license.korcham.net',
    writtenFeeKrw: 20200,
    practicalFeeKrw: 25000,
    writtenPassRatePct: 39.4,
    practicalPassRatePct: 19.8,
    eligibilitySummary: '응시자격 제한 없음 (코참패스 앱으로 상시 시험장 접수)',
    tipSummary: '공기업 사무직 가산점 만점 필수 자격으로, 필기 합격 후 2년 내 실기 상시 연속 응시가 유리해요.',
    rounds: ALWAYS_ON_CBT_ROUNDS,
  },
  {
    slug: 'korean-history-test',
    name: '한국사능력검정시험 (심화 1~3급)',
    shortAliases: ['한능검', '한국사', '한국사1급'],
    tier: 'office',
    tierLabel: '국사편찬위원회 · 국가검정',
    agency: '국사편찬위원회',
    officialUrl: 'https://www.historyexam.go.kr',
    writtenFeeKrw: 27000,
    practicalFeeKrw: 0,
    writtenPassRatePct: 58.2,
    practicalPassRatePct: 0,
    eligibilitySummary: '응시자격 제한 없음 (5·7·9급 공무원·교원임용·공기업 필수)',
    tipSummary: '권역별 원서접수 첫날 오후 13:00 오픈 직후 도심 고사장이 빠르게 마감돼요.',
    rounds: [
      {
        roundLabel: '2027년 제77회 한국사능력검정',
        writtenApplyStart: '2027-01-06',
        writtenApplyEnd: '2027-01-13',
        writtenExamDate: '2027-02-13',
        practicalApplyStart: '실기 없음 (단일 지필)',
        practicalExamDate: '-',
        finalPassDate: '2027-02-26',
      },
      {
        roundLabel: '2027년 제78회 한국사능력검정',
        writtenApplyStart: '2027-04-20',
        writtenApplyEnd: '2027-04-27',
        writtenExamDate: '2027-05-22',
        practicalApplyStart: '실기 없음 (단일 지필)',
        practicalExamDate: '-',
        finalPassDate: '2027-06-04',
      },
    ],
  },
  {
    slug: 'computerized-tax-accounting',
    name: '전산세무 1·2급 / 전산회계 1·2급',
    shortAliases: ['전산세무', '전산회계', '세무회계'],
    tier: 'office',
    tierLabel: '국가공인 · 세무회계',
    agency: '한국세무사회 국가공인자격시험',
    officialUrl: 'https://license.kacpta.or.kr',
    writtenFeeKrw: 30000,
    practicalFeeKrw: 0,
    writtenPassRatePct: 38.9,
    practicalPassRatePct: 0,
    eligibilitySummary: '응시자격 제한 없음 (이론 30% + 케이렙 실무 70% 동시 평가)',
    tipSummary: '세무사 사무소·일반 기업 재무회계팀 실무 취업 직결 1위 자격증이에요.',
    rounds: [
      {
        roundLabel: '2027년 제130회 전산세무회계',
        writtenApplyStart: '2027-01-07',
        writtenApplyEnd: '2027-01-13',
        writtenExamDate: '2027-02-06',
        practicalApplyStart: '필기+실무 동시 시행',
        practicalExamDate: '2027-02-06',
        finalPassDate: '2027-02-25',
      },
    ],
  },
  {
    slug: 'licensed-realtor',
    name: '공인중개사',
    shortAliases: ['중개사', '공인중개사', '부동산자격증'],
    tier: 'professional',
    tierLabel: '국가전문자격 · 국토부',
    agency: '한국산업인력공단 (큐넷 전문자격)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 13700,
    practicalFeeKrw: 14300,
    writtenPassRatePct: 23.4,
    practicalPassRatePct: 30.8,
    eligibilitySummary: '학력 · 나이 제한 없음 (연 1회 10월 마지막 토요일 1·2차 동시 시행)',
    tipSummary: '연 1회만 시행되므로 8월 정기 원서접수 기간을 놓치면 1년을 기다려야 해요.',
    rounds: [
      {
        roundLabel: '2027년 제38회 공인중개사',
        writtenApplyStart: '2027-08-02',
        writtenApplyEnd: '2027-08-06',
        writtenExamDate: '2027-10-30 (1·2차 동시)',
        practicalApplyStart: '2차 동시 접수',
        practicalExamDate: '2027-10-30',
        finalPassDate: '2027-12-01',
      },
    ],
  },
  {
    slug: 'housing-manager',
    name: '주택관리사보',
    shortAliases: ['주택관리사', '아파트관리소장'],
    tier: 'professional',
    tierLabel: '국가전문자격 · 국토부',
    agency: '한국산업인력공단 (큐넷 전문자격)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 21000,
    practicalFeeKrw: 19000,
    writtenPassRatePct: 14.8,
    practicalPassRatePct: 75.0,
    eligibilitySummary: '학력 · 나이 제한 없음 (2차는 선발예정인원 상대평가)',
    tipSummary: '공동주택 의무관리대상 아파트 관리사무소장 취업 전문 자격으로 정년 이후까지 일할 수 있어요.',
    rounds: [
      {
        roundLabel: '2027년 제30회 주택관리사보',
        writtenApplyStart: '2027-05-17',
        writtenApplyEnd: '2027-05-21',
        writtenExamDate: '2027-06-26 (1차)',
        practicalApplyStart: '2027-08-16',
        practicalExamDate: '2027-09-18 (2차)',
        finalPassDate: '2027-11-24',
      },
    ],
  },
  {
    slug: 'career-counselor-2',
    name: '직업상담사 2급',
    shortAliases: ['직업상담사', '취업상담'],
    tier: 'engineer',
    tierLabel: '국가기술 · 서비스',
    agency: '한국산업인력공단 (큐넷)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 19400,
    practicalFeeKrw: 20800,
    writtenPassRatePct: 50.4,
    practicalPassRatePct: 39.2,
    eligibilitySummary: '학력 · 경력 · 전공 제한 없음 (누구나 바로 응시 가능!)',
    tipSummary: '산업기사급 대우를 받으면서도 응시자격 제한이 없고 고용노동부 공무원 가산점이 부여돼요.',
    rounds: QNET_ENGINEER_ROUNDS_2027,
  },
  {
    slug: 'social-worker-1',
    name: '사회복지사 1급',
    shortAliases: ['사회복지사', '사복1급'],
    tier: 'professional',
    tierLabel: '국가전문자격 · 보건복지부',
    agency: '한국산업인력공단 (큐넷 전문자격)',
    officialUrl: 'https://www.q-net.or.kr',
    writtenFeeKrw: 25000,
    practicalFeeKrw: 0,
    writtenPassRatePct: 37.6,
    practicalPassRatePct: 0,
    eligibilitySummary: '사회복지사 2급 취득자(4년제 졸업 즉시 또는 전문대졸+실무 1년)',
    tipSummary: '매년 12월 초 원서접수 후 1월 중순 연 1회 시행되므로 접수 시기를 꼭 챙겨야 해요.',
    rounds: [
      {
        roundLabel: '2027년 제25회 사회복지사 1급',
        writtenApplyStart: '2026-12-07',
        writtenApplyEnd: '2026-12-11',
        writtenExamDate: '2027-01-16',
        practicalApplyStart: '실기 없음 (3교시 필기)',
        practicalExamDate: '-',
        finalPassDate: '2027-02-17',
      },
    ],
  },
];

export type EducationLevel =
  | 'highschool'
  | 'college2_related'
  | 'college2_unrelated'
  | 'college3_related'
  | 'univ4_related'
  | 'univ4_unrelated';

export interface EligibilityCheckInput {
  education: EducationLevel;
  workMonths: number;
  creditBankPoints: number;
}

export interface EligibilityCheckResult {
  canTakeEngineer: boolean;
  canTakeIndEngineer: boolean;
  engineerShortfallNote: string;
  indEngineerShortfallNote: string;
  steps: BreakdownStepRow[];
}

/**
 * Statutory Qualification Calculator (`국가기술자격법 시행령 제12조의2 [별표 4의2]`)
 */
export function evaluateEngineerEligibility(
  input: EligibilityCheckInput,
): EligibilityCheckResult {
  const months = Math.max(0, Math.floor(input.workMonths));
  const credits = Math.max(0, Math.floor(input.creditBankPoints));

  let reqMonthsEngineer = 48;
  let reqMonthsInd = 24;
  let eduLabel = '고졸 이하 / 비관련 학력';

  switch (input.education) {
    case 'univ4_related':
      reqMonthsEngineer = 0;
      reqMonthsInd = 0;
      eduLabel = '4년제 대학 관련학과 졸업(예정)';
      break;
    case 'univ4_unrelated':
      reqMonthsEngineer = 48;
      reqMonthsInd = 24;
      eduLabel = '4년제 대학 비관련학과 졸업 (※ 정보처리기사·빅분기는 즉시 가능, 기술계열은 경력/타전공 48학점 필요)';
      break;
    case 'college3_related':
      reqMonthsEngineer = 12;
      reqMonthsInd = 0;
      eduLabel = '3년제 전문대 관련학과 졸업(예정)';
      break;
    case 'college2_related':
      reqMonthsEngineer = 24;
      reqMonthsInd = 0;
      eduLabel = '2년제 전문대 관련학과 졸업(예정)';
      break;
    case 'college2_unrelated':
      reqMonthsEngineer = 48;
      reqMonthsInd = 24;
      eduLabel = '전문대 비관련학과 졸업';
      break;
    case 'highschool':
      reqMonthsEngineer = 48;
      reqMonthsInd = 24;
      eduLabel = '고등학교 졸업 이하 (순수 경력 또는 학점은행제 기준)';
      break;
  }

  const creditPassEngineer =
    credits >= 106 || (input.education === 'univ4_unrelated' && credits >= 48);
  const creditPassInd = credits >= 41;

  const canTakeEngineer = months >= reqMonthsEngineer || creditPassEngineer;
  const canTakeIndEngineer = months >= reqMonthsInd || creditPassInd;

  const remMonthsEng = Math.max(0, reqMonthsEngineer - months);
  const remCreditsEng =
    input.education === 'univ4_unrelated'
      ? Math.max(0, 48 - credits)
      : Math.max(0, 106 - credits);

  const remMonthsInd = Math.max(0, reqMonthsInd - months);
  const remCreditsInd = Math.max(0, 41 - credits);

  const engineerShortfallNote = canTakeEngineer
    ? '즉시 기사 응시 가능 요건을 충족해요!'
    : input.education === 'univ4_unrelated'
      ? `실무경력 ${remMonthsEng}개월 추가 또는 학점은행제 타전공 ${remCreditsEng}학점 이수 시 응시 가능해요. (단, 정보처리기사·직업상담사2급은 지금 바로 응시 가능)`
      : `실무경력 ${remMonthsEng}개월 추가 또는 학점은행제 ${remCreditsEng}학점(총 106학점) 충족 시 응시 가능해요.`;

  const indEngineerShortfallNote = canTakeIndEngineer
    ? '즉시 산업기사 응시 가능 요건을 충족해요!'
    : `실무경력 ${remMonthsInd}개월 추가 또는 학점은행제 ${remCreditsInd}학점(총 41학점) 충족 시 응시 가능해요.`;

  const steps: BreakdownStepRow[] = [
    {
      label: '선택한 최종 학력 · 전공 구분',
      formula: eduLabel,
      valueText: input.education === 'univ4_related' ? '관련 4년제' : '경력/학점 합산',
    },
    {
      label: '동일·유사 직무 실무경력 인정 개월수',
      formula: `기사 필요 ${reqMonthsEngineer}개월 / 산업기사 필요 ${reqMonthsInd}개월`,
      valueText: `${months}개월`,
    },
    {
      label: '학점은행제 누적 보유(예정) 학점',
      formula:
        input.education === 'univ4_unrelated'
          ? '타전공 학사 48학점(일반 106학점) / 산업기사 41학점'
          : '기사 106학점 / 산업기사 41학점 기준',
      valueText: `${credits}학점`,
    },
    {
      label: '기사(Engineer) 응시 가능 판정',
      formula: engineerShortfallNote,
      valueText: canTakeEngineer ? '응시 가능' : '요건 보완 필요',
      tone: canTakeEngineer ? 'highlight' : 'deduct',
    },
    {
      label: '산업기사(Industrial Engineer) 응시 가능 판정',
      formula: indEngineerShortfallNote,
      valueText: canTakeIndEngineer ? '응시 가능' : '요건 보완 필요',
      tone: canTakeIndEngineer ? 'highlight' : 'default',
    },
  ];

  return {
    canTakeEngineer,
    canTakeIndEngineer,
    engineerShortfallNote,
    indEngineerShortfallNote,
    steps,
  };
}

export function computeDaysUntil(isoDate: string, nowMs: number): number | null {
  const parsed = Date.parse(`${isoDate}T00:00:00+09:00`);
  if (Number.isNaN(parsed)) return null;
  return Math.ceil((parsed - nowMs) / 86_400_000);
}
