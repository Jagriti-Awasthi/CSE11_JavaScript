import test from 'node:test';
import assert from 'node:assert/strict';

// Add linked decimal digits stored least significant first
export function addDigits(a, b, carry = 0) {
  if (!a && !b && !carry) return null;
  const sum = (a?.[0] ?? 0) + (b?.[0] ?? 0) + carry;
  return [sum % 10, addDigits(a?.[1], b?.[1], Math.floor(sum / 10))];
}

test('Add linked decimal digits stored least significant first', () => {
  assert.deepEqual(addDigits([9, [9, null]], [1, null]), [0, [0, [1, null]]]);
  assert.deepEqual(addDigits([0, null], [0, null]), [0, null]);
});
