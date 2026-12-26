import test from 'node:test';
import assert from 'node:assert/strict';

// Count trailing zero bits including the all-zero word
export function trailingZeros(n) {
  const lowest = n & -n;
  return lowest ? 31 - Math.clz32(lowest) : 32;
}

test('Count trailing zero bits including the all-zero word', () => {
  assert.deepEqual(trailingZeros(0), 32);
  assert.deepEqual(trailingZeros(40), 3);
  assert.deepEqual(trailingZeros(7), 0);
});
