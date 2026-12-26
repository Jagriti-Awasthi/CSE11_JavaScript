import test from 'node:test';
import assert from 'node:assert/strict';

// Compute floor square roots with integer binary search
export function integerRoot(n) {
  if (!Number.isSafeInteger(n) || n < 0) return null;
  let lo = 0, hi = n;
  while (lo < hi) {
    const m = lo + Math.ceil((hi - lo) / 2);
    if (m * m > n) hi = m - 1;
    else lo = m;
  }
  return lo;
}

test('Compute floor square roots with integer binary search', () => {
  assert.deepEqual(integerRoot(15), 3);
  assert.deepEqual(integerRoot(16), 4);
  assert.deepEqual(integerRoot(0), 0);
  assert.deepEqual(integerRoot(-1), null);
});
