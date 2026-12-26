import test from 'node:test';
import assert from 'node:assert/strict';

// Decide whether a subset reaches a target sum
export function subsetSum(values, target) {
  const sums = new Set([0]);
  for (const x of values) {
    for (const sum of [...sums]) sums.add(sum + x);
  }
  return sums.has(target);
}

test('Decide whether a subset reaches a target sum', () => {
  assert.deepEqual(subsetSum([4, -2, 8], 2), true);
  assert.deepEqual(subsetSum([2], 4), false);
  assert.deepEqual(subsetSum([], 0), true);
});
