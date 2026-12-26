import test from 'node:test';
import assert from 'node:assert/strict';

// Find two distinct indices that sum to a target
export function twoSum(values, target) {
  const seen = new Map();
  for (const [i, value] of values.entries()) {
    const other = target - value;
    if (seen.has(other)) return [seen.get(other), i];
    seen.set(value, i);
  }
  return null;
}

test('Find two distinct indices that sum to a target', () => {
  assert.deepEqual(twoSum([4, 2, 7], 9), [1, 2]);
  assert.deepEqual(twoSum([3, 3], 6), [0, 1]);
  assert.deepEqual(twoSum([5], 10), null);
});
