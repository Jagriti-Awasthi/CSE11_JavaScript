import test from 'node:test';
import assert from 'node:assert/strict';

// Remove k digits to minimise a decimal number
export function removeDigits(s, k) {
  const stack = [];
  for (const digit of s) {
    while (k > 0 && stack.at(-1) > digit) { stack.pop(); k--; }
    stack.push(digit);
  }
  stack.length = Math.max(0, stack.length - k);
  return stack.join('').replace(/^0+/, '') || '0';
}

test('Remove k digits to minimise a decimal number', () => {
  assert.deepEqual(removeDigits('1432219', 3), '1219');
  assert.deepEqual(removeDigits('10200', 1), '200');
  assert.deepEqual(removeDigits('123', 3), '0');
});
