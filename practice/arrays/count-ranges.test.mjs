import test from 'node:test';
import assert from 'node:assert/strict';

// Count contiguous ranges with a given sum
export function countRanges(values, target) {
  const counts = new Map([[0, 1]]);
  let sum = 0;
  let matches = 0;
  for (const value of values) {
    sum += value;
    matches += counts.get(sum - target) ?? 0;
    counts.set(sum, (counts.get(sum) ?? 0) + 1);
  }
  return matches;
}

test('Count contiguous ranges with a given sum', () => {
  assert.deepEqual(countRanges([1, -1, 1], 1), 3);
  assert.deepEqual(countRanges([0, 0], 0), 3);
  assert.deepEqual(countRanges([], 0), 0);
});
