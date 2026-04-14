import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('fungsi sum() harus mengembalikan hasil penjumlahan dua angka dengan benar', () => {
  // Pengujian angka positif
  assert.strictEqual(sum(1, 2), 3);

  // Pengujian angka negatif
  assert.strictEqual(sum(-1, -1), -2);

  // Pengujian angka nol
  assert.strictEqual(sum(5, 0), 5);
});

test('fungsi sum() harus menghasilkan nilai yang tepat untuk angka desimal', () => {
  const result = sum(0.1, 0.2);
  // Menggunakan pendekatan angka desimal karena keterbatasan floating point
  assert.strictEqual(Number(result.toFixed(1)), 0.3);
});