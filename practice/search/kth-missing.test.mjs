import test from 'node:test';
import assert from 'node:assert/strict';

// Return the kth missing positive in a strictly increasing positive list
export function kthMissing(a, k) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (a[m] - m - 1 < k) lo = m + 1;
    else hi = m;
  }
  return lo + k;
}

test('Return the kth missing positive in a strictly increasing positive list', () => {
  assert.deepEqual(kthMissing([2, 3, 4, 7, 11], 5), 9);
  assert.deepEqual(kthMissing([], 3), 3);
  assert.deepEqual(kthMissing([1, 2], 1), 3);
});
