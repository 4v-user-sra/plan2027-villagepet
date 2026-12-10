import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  calculateChannelShare,
  calculatePipelineConversionTarget,
  sumBudgetValues,
  formatBRL,
} from './metrics';

test('calculateChannelShare computes accurate rounded percentages for Village Pet', () => {
  assert.equal(calculateChannelShare(5393.6, 945.39), 85);
  assert.equal(calculateChannelShare(377542, 207151), 65);
  assert.equal(calculateChannelShare(0, 0), 0);
});

test('calculatePipelineConversionTarget computes accurate target percentages', () => {
  assert.equal(calculatePipelineConversionTarget(230000, 20), 46000);
  assert.equal(calculatePipelineConversionTarget(0, 10), 0);
});

test('sumBudgetValues totals monthly budgets and ignores invalid values', () => {
  assert.equal(sumBudgetValues([600, 500, 600]), 1700);
  assert.equal(sumBudgetValues([300, 250, 400]), 950);
  assert.equal(sumBudgetValues([-100, Number.NaN, 500]), 500);
});

test('formatBRL formats Brazilian Real currency cleanly', () => {
  const formatted = formatBRL(6338.99, 2);
  assert.ok(formatted.includes('6.338,99'));
  assert.ok(formatted.includes('R$'));
});

test('no legacy client strings remain in src/data.ts or index.html', () => {
  const filesToCheck = [
    path.resolve(process.cwd(), 'index.html'),
    path.resolve(process.cwd(), 'src/data.ts'),
  ];
  const forbidden = ['Telenick', 'Nícolas', 'NK6000', 'Intec', 'Arujá', 'Bessan', 'Katiane'];

  for (const filePath of filesToCheck) {
    const content = fs.readFileSync(filePath, 'utf-8');
    for (const term of forbidden) {
      assert.equal(
        content.includes(term),
        false,
        `Legacy term "${term}" found in ${filePath}`
      );
    }
  }
});
