import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NATIONAL_CERTS } from '../src/data/certData.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '..', 'dist');
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

const SITE_ORIGIN = 'https://cert.fruitsbasket.kr';
const TODAY = '2026-12-01';

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const pages = [
  {
    route: '',
    title:
      '국가자격증 시험일정 · 원서접수 알리미 — 큐넷 기사·기능사·컴활·한국사 D-Day & 합격률',
    description:
      '전기기사·산업안전기사·정보처리기사·지게차운전기능사·컴활·한국사능력검정·공인중개사 등 주요 국가자격증 원서접수 D-Day, 시험일, 합격률, 응시료와 응시자격 계산기를 제공합니다.',
    bodyHtml: `
      <main style="max-width:46rem;margin:0 auto;padding:24px 20px;line-height:1.65;">
        <h1>국가자격증 시험일정 · 원서접수 D-Day &amp; 합격률 조회</h1>
        <p>큐넷 정기 기사·산업기사·기능사, 대한상공회의소 상시검정(컴활), 한국사능력검정, 데이터자격(SQLD·빅분기), 공인중개사·사회복지사1급 원서접수 일정과 합격률을 한눈에 비교하세요.</p>
        <p><a href="/check">→ 기사 · 산업기사 응시자격 1분 자가진단 계산기 바로가기</a></p>
        <ul>
          ${NATIONAL_CERTS.map(
            (c) =>
              `<li><a href="/cert/${c.slug}">${escapeHtml(c.name)} 시험일정 · 원서접수 · 합격률 (${escapeHtml(c.tierLabel)})</a></li>`,
          ).join('')}
        </ul>
      </main>`,
  },
  {
    route: 'check',
    title:
      '기사 · 산업기사 응시자격 계산기 — 학력·실무경력·학점은행제 41/106학점 자가진단',
    description:
      '국가기술자격법 시행령 기준 비전공 대졸·전문대졸·고졸 수험생의 기사·산업기사 응시 가능 여부와 부족한 경력 개월수·학점은행제 학점을 즉시 계산합니다.',
    bodyHtml: `
      <main style="max-width:46rem;margin:0 auto;padding:24px 20px;line-height:1.65;">
        <h1>기사 · 산업기사 응시자격 자가진단 계산기</h1>
        <p>국가기술자격법 시행령 제12조의2 [별표 4의2] 기준 최종 학력, 동일·유사 실무경력 개월수, 학점은행제 보유 학점(산업기사 41학점 · 기사 106학점 · 4년제 대졸 타전공 48학점)을 합산해 응시 가능 여부를 즉시 판정합니다.</p>
      </main>`,
  },
];

for (const cert of NATIONAL_CERTS) {
  pages.push({
    route: `cert/${cert.slug}`,
    title: `${cert.name} 시험일정 · 원서접수일 · 합격률 · 응시료 총정리 | 국가자격증 알리미`,
    description: `${cert.name}(${cert.tierLabel}) 회차별 필기·실기 원서접수 기간, 시험일, 합격자 발표일, 평균 합격률(필기 ${cert.writtenPassRatePct}%), 응시료와 응시자격 요건을 확인하세요.`,
    bodyHtml: `
      <main style="max-width:46rem;margin:0 auto;padding:24px 20px;line-height:1.65;">
        <p><a href="/">← 전체 국가자격증 시험일정 목록</a></p>
        <h1>${escapeHtml(cert.name)} 시험일정 · 원서접수 · 합격률 안내</h1>
        <p><strong>시행기관:</strong> ${escapeHtml(cert.agency)} | <strong>구분:</strong> ${escapeHtml(cert.tierLabel)}</p>
        <p><strong>응시자격:</strong> ${escapeHtml(cert.eligibilitySummary)}</p>
        <p><strong>응시료 및 합격률:</strong> 필기 ${cert.writtenFeeKrw.toLocaleString('ko-KR')}원 (합격률 ${cert.writtenPassRatePct}%)${cert.practicalFeeKrw > 0 ? ` / 실기 ${cert.practicalFeeKrw.toLocaleString('ko-KR')}원 (합격률 ${cert.practicalPassRatePct}%)` : ''}</p>
        <h2>회차별 원서접수 및 시험일정</h2>
        <ul>
          ${cert.rounds
            .map(
              (r) =>
                `<li>${escapeHtml(r.roundLabel)}: 필기접수 ${escapeHtml(r.writtenApplyStart)} ~ ${escapeHtml(r.writtenApplyEnd)} / 필기시험 ${escapeHtml(r.writtenExamDate)} / 최종발표 ${escapeHtml(r.finalPassDate)}</li>`,
            )
            .join('')}
        </ul>
        <p>${escapeHtml(cert.tipSummary)}</p>
      </main>`,
  });
}

for (const p of pages) {
  const canonical = p.route ? `${SITE_ORIGIN}/${p.route}` : `${SITE_ORIGIN}/`;
  const html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(p.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(p.description)}" />`,
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonical}" />`,
    )
    .replace('<div id="root"></div>', `<div id="root">${p.bodyHtml}</div>`);

  const outDir = p.route ? path.join(distDir, p.route) : distDir;
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((r) => {
    const loc = r.route ? `${SITE_ORIGIN}/${r.route}` : `${SITE_ORIGIN}/`;
    return `  <url><loc>${loc}</loc><lastmod>${TODAY}</lastmod></url>`;
  })
  .join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`,
  'utf8',
);

console.log(`SSG prerendered ${pages.length} static HTML routes + sitemap.xml + robots.txt.`);
