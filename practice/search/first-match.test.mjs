import test from 'node:test';
import assert from 'node:assert/strict';

// Locate the first matching index in sorted data
export function firstMatch(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo < a.length && a[lo] === x ? lo : -1;
}

test('Locate the first matching index in sorted data', () => {
  assert.deepEqual(firstMatch([1, 2, 2], 2), 1);
  assert.deepEqual(firstMatch([], 1), -1);
  assert.deepEqual(firstMatch([1, 3], 2), -1);
});
