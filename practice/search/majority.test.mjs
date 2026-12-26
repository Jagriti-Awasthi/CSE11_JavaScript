import test from 'node:test';
import assert from 'node:assert/strict';

// Select and verify a strict majority by cancellation
export function majority(a) {
  let candidate, votes = 0;
  for (const x of a) {
    if (!votes) candidate = x;
    votes += x === candidate ? 1 : -1;
  }
  return a.filter(x => x === candidate).length > a.length / 2 ? candidate : null;
}

test('Select and verify a strict majority by cancellation', () => {
  assert.deepEqual(majority([2, 1, 2]), 2);
  assert.deepEqual(majority([1, 2]), null);
  assert.deepEqual(majority([]), null);
});
