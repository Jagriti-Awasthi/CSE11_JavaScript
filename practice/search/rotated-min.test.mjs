import test from 'node:test';
import assert from 'node:assert/strict';

// Find the minimum in a rotated sorted array with repeats
export function rotatedMin(a) {
  let l = 0, r = a.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (a[m] > a[r]) l = m + 1;
    else if (a[m] < a[r]) r = m;
    else r--;
  }
  return a[l];
}

test('Find the minimum in a rotated sorted array with repeats', () => {
  assert.deepEqual(rotatedMin([2, 2, 0, 1, 2]), 0);
  assert.deepEqual(rotatedMin([3]), 3);
  assert.deepEqual(rotatedMin([]), undefined);
});
