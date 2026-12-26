import test from 'node:test';
import assert from 'node:assert/strict';

// Reverse all bits of an unsigned word
export function reverseBits(n) {
  let result = 0;
  for (let i = 0; i < 32; i++) {
    result = (result << 1) | (n & 1);
    n >>>= 1;
  }
  return result >>> 0;
}

test('Reverse all bits of an unsigned word', () => {
  assert.deepEqual(reverseBits(1), 2147483648);
  assert.deepEqual(reverseBits(0), 0);
  assert.deepEqual(reverseBits(2147483648), 1);
});
