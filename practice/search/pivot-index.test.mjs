import test from 'node:test';
import assert from 'node:assert/strict';

// Locate the first balanced prefix and suffix pivot
export function pivotIndex(a) {
  let left = 0, right = a.reduce((s, x) => s + x, 0);
  for (const [i, x] of a.entries()) {
    right -= x;
    if (left === right) return i;
    left += x;
  }
  return -1;
}

test('Locate the first balanced prefix and suffix pivot', () => {
  assert.deepEqual(pivotIndex([1, 7, 3, 6, 5, 6]), 3);
  assert.deepEqual(pivotIndex([1]), 0);
  assert.deepEqual(pivotIndex([1, 2]), -1);
});
