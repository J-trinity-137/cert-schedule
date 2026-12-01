import {
  buildLawGoKrArticleUrl,
  type ChecklistDocItem,
  type PracticalTemplateItem,
  type StatutoryClauseItem,
  type StatutoryTrapCaseItem,
} from '@trinity/app-kit-core';

export function buildCertPracticalKit(params: {
  mode: 'schedule' | 'check' | 'verify' | 'detail';
  focusName?: string | undefined;
}): {
  clauses: readonly StatutoryClauseItem[];
  templates: readonly PracticalTemplateItem[];
  checklist: readonly ChecklistDocItem[];
  traps: readonly StatutoryTrapCaseItem[];
} {
  const certLabel = params.focusName ?? '기사 · 산업기사 국가기술자격';

  const clauses: StatutoryClauseItem[] = [
    {
      id: 'ntq-decree-12-2',
      badge: '시행령 별표 원문',
      title: '국가기술자격법 시행령 제12조의2 및 [별표 1의2] (기사 106학점 · 산업기사 41학점 응시자격)',
      effectiveMeta: '국가기술자격법 시행령 현행 시행',
      verbatimExcerpt:
        '기사 응시자격: ① 관련학과 대학 졸업자(졸업예정자) / ② 동일·유사 직무분야 실무경력 4년 이상인 사람 / ③ 「학점인정 등에 관한 법률」에 따라 106학점 이상을 인정받은 사람(전문대졸 등 학력별 차등 경력·학점 결합 포함). 산업기사 응시자격: ① 관련학과 전문대졸(예정) / ② 실무경력 2년 이상 / ③ 학점은행제 41학점 이상 인정자.',
      practicalNote:
        '비전공 4년제 대졸자라도 학점은행제 "타전공 학사학위(전공 48학점)" 과정을 활용하면 4년 실무경력 없이도 최단 1~2학기 만에 기사 응시자격을 적법하게 취득할 수 있습니다.',
      officialUrl: buildLawGoKrArticleUrl('국가기술자격법시행령', '제12조의2'),
      officialUrlLabel: '국가기술자격법 시행령 제12조의2 원문 ↗',
    },
    {
      id: 'hrd-card-act-12',
      badge: '법률 · 고시 원문',
      title: '국민 평생 직업능력 개발법 제12조 및 국민내일배움카드 운영규정 (5년 300~500만 원 지원)',
      effectiveMeta: '고용노동부 고시 · 재직자·구직자·자영업자 지원 기준',
      verbatimExcerpt:
        '고용노동부장관은 직업능력개발훈련을 받으려는 사람에게 계좌(국민내일배움카드)를 발급하여 5년간 300만 원(저소득층·특수형태근로종사자 등 우대계층 최대 500만 원) 한도로 훈련비를 지원할 수 있으며, 직종별 취업률에 따라 자부담률(0%~55%)을 차등 적용한다.',
      practicalNote:
        '국가기간·전략산업직종 훈련이나 K-Digital Training 과정은 300만 원 한도와 별개로 전액(자부담 0원) 국비 지원되는 과정이 많으므로 HRD-Net에서 과정 구분을 먼저 확인하세요.',
      officialUrl: buildLawGoKrArticleUrl('국민평생직업능력개발법', '제12조'),
      officialUrlLabel: '직업능력개발법 제12조 원문 ↗',
    },
  ];

  const templates: PracticalTemplateItem[] = [
    {
      id: 'qnet-career-cert-request',
      categoryBadge: '큐넷 서류심사 반려 방지 문안',
      title: `${certLabel} 응시자격 입증용 경력증명서(별지 제8호서식) 발급 요청 문안`,
      usageHint:
        '이전 직장·현 직장 인사팀에 경력증명서를 요청할 때 담당업무란이 "일반사무/단순보조"로 적히면 큐넷 서류심사에서 불인정되므로 아래 안내 문안을 함께 보내세요.',
      filledBody: `[국가기술자격 응시자격 제출용 경력증명서 발급 요청]
안녕하세요. 한국산업인력공단(큐넷) ${certLabel} 시험 응시자격 서류심사 제출을 위해 [국가기술자격법 시행규칙 별지 제8호서식 경력(재직)증명서] 발급을 요청드립니다.

1. 근무기간 기재: 입사일~퇴사일(또는 현재일) 연·월·일 정확히 표기
2. 담당업무 기재 유의사항: 단순 "사무·관리·보조"가 아닌 실제 수행한 기술·현장 실무(예: 설비 유지보수, 안전점검 및 위험성평가, 품질관리, 시공·설계 실무 등 구체적 직무 내용)가 명시되어야 공단 심사에서 인정됩니다.
3. 직인 날인: 사업자등록번호 및 법인(대표자) 직인 날인 부탁드립니다. 감사합니다.`,
    },
  ];

  const checklist: ChecklistDocItem[] = [
    {
      id: 'qnet-self-diagnosis',
      documentName: '큐넷 마이페이지 → 응시자격 자가진단 및 온라인 학력·경력 사전 제출',
      issuerAndPath: '큐넷(q-net.or.kr) 로그인 → 마이페이지 → 응시자격 → 응시자격 자가진단',
      whyNeeded:
        '협약 대학 졸업정보 및 건강보험·고용보험 가입 경력은 공인인증 연동만으로 방문 없이 온라인 즉시 승인 처리 가능',
      issueUrl: 'https://www.q-net.or.kr',
      issueUrlLabel: '큐넷 자가진단 열기 ↗',
    },
    {
      id: 'nile-credit-registration',
      documentName: '학점은행제 학습자등록 + 학점인정 완료 증명서 (106학점/41학점 응시자)',
      issuerAndPath: '국가평생교육진흥원 학점은행(cb.or.kr) · 분기별(1·4·7·10월) 인정 신청',
      whyNeeded:
        '수업만 다 들었다고 자동 인정되지 않으며, 필기시험일 전까지 "학점인정 신청" 접수가 완료되어야 응시자격이 인정됨',
      issueUrl: 'https://www.cb.or.kr',
      issueUrlLabel: '국가평생교육진흥원 ↗',
    },
  ];

  const traps: StatutoryTrapCaseItem[] = [
    {
      id: 'written-pass-void-deadline',
      situation: '기사 필기시험에 합격했는데 실기 원서접수 마감까지 응시자격 증빙서류를 안 낸 경우',
      rulingOrPenalty: '필기시험 합격 자동 무효 처리 (2년 면제 혜택도 즉시 소멸!)',
      authorityBasis: '국가기술자격법 시행규칙 제14조제3항 (응시자격 서류제출 기한)',
      actionTip:
        '필기 합격 발표 직후 지정된 응시자격 서류제출 기간 내에 서류 승인을 완료해야 실기 접수가 열리고 2년간 필기 면제 자격이 확정됩니다.',
    },
    {
      id: 'unaccredited-private-cert',
      situation: '"한국OO자격협회 발급 1급 국가등록 자격증" 광고를 보고 비싼 수강료를 결제하려는 경우',
      rulingOrPenalty: '"등록민간자격"과 "국가공인민간자격"은 완전히 다름 — 공기업 가점 불인정!',
      authorityBasis: '자격기본법 제17조(등록) vs 제19조(국가공인)',
      actionTip:
        '단순 등록민간자격은 수만 개에 달하며 공신력 심사를 거친 것이 아닙니다. 반드시 한국직업능력연구원 민간자격정보서비스(pqi.or.kr)에서 [국가공인] 배지가 있는지 확인하세요.',
    },
  ];

  return { clauses, templates, checklist, traps };
}
