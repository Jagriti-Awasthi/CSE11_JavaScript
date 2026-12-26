import test from 'node:test';
import assert from 'node:assert/strict';

// Compute the maximum nonempty subarray sum
export function maxSubarray(values) {
  if (!values.length) return null;
  let best = -Infinity;
  let ending = 0;
  for (const x of values) {
    ending = Math.max(x, ending + x);
    best = Math.max(best, ending);
  }
  return best;
}

test('Compute the maximum nonempty subarray sum', () => {
  assert.deepEqual(maxSubarray([-3, -1, -7]), -1);
  assert.deepEqual(maxSubarray([2, -1, 4, -9]), 5);
  assert.deepEqual(maxSubarray([]), null);
});
