import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('Pengujian fungsi sum secara menyeluruh', (t) => {
  t.test('harus mengembalikan hasil penjumlahan jika kedua argumen adalah angka positif', () => {
    assert.strictEqual(sum(5, 10), 15);
    assert.strictEqual(sum(0, 0), 0);
  });

  t.test('harus mengembalikan 0 jika salah satu atau kedua argumen bukan tipe data number', () => {
    assert.strictEqual(sum('5', 10), 0); // a bukan number
    assert.strictEqual(sum(5, '10'), 0); // b bukan number
    assert.strictEqual(sum(null, 10), 0); // a adalah null
    assert.strictEqual(sum(5, undefined), 0); // b adalah undefined
    assert.strictEqual(sum({}, []), 0); // keduanya bukan number
  });

  t.test('harus mengembalikan 0 jika salah satu atau kedua argumen adalah angka negatif', () => {
    assert.strictEqual(sum(-1, 10), 0); // a negatif
    assert.strictEqual(sum(5, -10), 0); // b negatif
    assert.strictEqual(sum(-5, -5), 0); // keduanya negatif
  });
});