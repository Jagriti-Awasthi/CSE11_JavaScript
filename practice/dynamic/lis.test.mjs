import test from 'node:test';
import assert from 'node:assert/strict';

// Find longest strictly increasing subsequence length
export function lis(a) {
  const lengths = Array(a.length).fill(1);
  let best = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < i; j++) {
      if (a[j] < a[i]) lengths[i] = Math.max(lengths[i], lengths[j] + 1);
    }
    best = Math.max(best, lengths[i]);
  }
  return best;
}

test('Find longest strictly increasing subsequence length', () => {
  assert.deepEqual(lis([3, 1, 2, 2, 4]), 3);
  assert.deepEqual(lis([]), 0);
});
