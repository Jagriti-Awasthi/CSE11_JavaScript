import test from 'node:test';
import assert from 'node:assert/strict';

// Find a peak with no larger neighbour
export function peakIndex(a) {
  if (!a.length) return -1;
  let l = 0, r = a.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (a[m] < a[m + 1]) l = m + 1;
    else r = m;
  }
  return l;
}

test('Find a peak with no larger neighbour', () => {
  assert.deepEqual(peakIndex([1, 4, 3]), 1);
  assert.deepEqual(peakIndex([2, 2]), 0);
  assert.deepEqual(peakIndex([]), -1);
});
