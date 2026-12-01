import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  NATIONAL_CERTS,
  evaluateEngineerEligibility,
} from '../src/data/certData.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

test('all 30 national certifications have unique slugs, official URLs, and rounds', () => {
  assert.equal(NATIONAL_CERTS.length, 30);
  const slugs = new Set(NATIONAL_CERTS.map((c) => c.slug));
  assert.equal(slugs.size, 30);
  for (const cert of NATIONAL_CERTS) {
    assert.equal(cert.officialUrl.startsWith('https://'), true);
    assert.ok(cert.rounds.length >= 1);
  }
});

test('engineer eligibility calculator applies statutory months & credit bank thresholds', () => {
  const unqual = evaluateEngineerEligibility({
    education: 'highschool',
    workMonths: 12,
    creditBankPoints: 20,
  });
  assert.equal(unqual.canTakeEngineer, false);
  assert.equal(unqual.canTakeIndEngineer, false);

  const creditInd = evaluateEngineerEligibility({
    education: 'highschool',
    workMonths: 0,
    creditBankPoints: 41,
  });
  assert.equal(creditInd.canTakeIndEngineer, true);
  assert.equal(creditInd.canTakeEngineer, false);

  const univOtherMajor = evaluateEngineerEligibility({
    education: 'univ4_unrelated',
    workMonths: 0,
    creditBankPoints: 48,
  });
  assert.equal(univOtherMajor.canTakeEngineer, true);
});

test('cert.css contains zero raw hex color literals', () => {
  const css = fs.readFileSync(
    path.join(projectRoot, 'src', 'styles', 'cert.css'),
    'utf8',
  );
  assert.equal(css.match(/#[0-9a-fA-F]{3,8}\b/g), null);
});
