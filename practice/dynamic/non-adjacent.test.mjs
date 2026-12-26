import test from 'node:test';
import assert from 'node:assert/strict';

// Maximise the sum of nonadjacent elements
export function nonAdjacent(a) {
  let skip = 0, take = 0;
  for (const x of a) [skip, take] = [Math.max(skip, take), skip + x];
  return Math.max(skip, take);
}

test('Maximise the sum of nonadjacent elements', () => {
  assert.deepEqual(nonAdjacent([2, 7, 9, 3, 1]), 12);
  assert.deepEqual(nonAdjacent([-3, -2]), 0);
});
