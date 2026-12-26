import test from 'node:test';
import assert from 'node:assert/strict';

// Rotate an unsigned word left with wraparound
export function rotateBits(n, k) {
  return ((n << k) | (n >>> (32 - k))) >>> 0;
}

test('Rotate an unsigned word left with wraparound', () => {
  assert.deepEqual(rotateBits(2147483648, 1), 1);
  assert.deepEqual(rotateBits(5, 32), 5);
  assert.deepEqual(rotateBits(1, -1), 2147483648);
});
