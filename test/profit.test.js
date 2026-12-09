import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateProfit, formatRupiah } from '../src/profit.js';

test('calculates unit HPP, marketplace fee and net margin', () => {
  const result = calculateProfit({ materials:120000, packaging:20000, production:10000, batchYield:10, sellingPrice:25000, marketplacePercent:8, marketplaceFixed:1000 });
  assert.equal(result.hpp, 15000);
  assert.equal(result.marketplaceFee, 3000);
  assert.equal(result.netProfit, 7000);
  assert.equal(result.netMargin, 28);
});
test('supports zero marketplace fees', () => {
  const result = calculateProfit({ materials:50000, batchYield:5, sellingPrice:20000 });
  assert.equal(result.marketplaceFee, 0);
  assert.equal(result.netProfit, 10000);
});
test('rejects zero or negative batch yield', () => {
  assert.throws(() => calculateProfit({ materials:100, batchYield:0, sellingPrice:10 }), /hasil produksi/i);
});
test('rejects marketplace percentages above 100', () => {
  assert.throws(() => calculateProfit({ materials:100, batchYield:1, sellingPrice:10, marketplacePercent:120 }), /persentase/i);
});
test('formats Indonesian rupiah without decimals', () => {
  assert.match(formatRupiah(12500), /12\.500/);
});
