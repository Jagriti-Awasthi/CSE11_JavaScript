import test from 'node:test';
import assert from 'node:assert/strict';

// Recognise powers of two in the unsigned 32-bit range
export function powerOfTwo(n) {
  return Number.isInteger(n) && n > 0 && n <= 0xffffffff && (n & (n - 1)) === 0;
}

test('Recognise powers of two in the unsigned 32-bit range', () => {
  assert.deepEqual(powerOfTwo(0), false);
  assert.deepEqual(powerOfTwo(2147483648), true);
  assert.deepEqual(powerOfTwo(15), false);
});
