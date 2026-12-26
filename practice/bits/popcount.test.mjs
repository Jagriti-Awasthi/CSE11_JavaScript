import test from 'node:test';
import assert from 'node:assert/strict';

// Count set bits in a 32-bit word
export function popcount(n) {
  let count = 0;
  for (n >>>= 0; n; n &= n - 1) count++;
  return count;
}

test('Count set bits in a 32-bit word', () => {
  assert.deepEqual(popcount(-1), 32);
  assert.deepEqual(popcount(0), 0);
  assert.deepEqual(popcount(13), 3);
});
