import test from 'node:test';
import assert from 'node:assert/strict';

// Swap adjacent bit pairs across a word
export function swapPairs(n) {
  const even = (n & 0x55555555) << 1;
  const odd = (n & 0xaaaaaaaa) >>> 1;
  return (even | odd) >>> 0;
}

test('Swap adjacent bit pairs across a word', () => {
  assert.deepEqual(swapPairs(1), 2);
  assert.deepEqual(swapPairs(3), 3);
  assert.deepEqual(swapPairs(2147483648), 1073741824);
});
