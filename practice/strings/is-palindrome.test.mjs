import test from 'node:test';
import assert from 'node:assert/strict';

// Check a palindrome ignoring case and punctuation
export function isPalindrome(s) {
  const chars = [...s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')];
  return chars.every((c, i) => c === chars[chars.length - i - 1]);
}

test('Check a palindrome ignoring case and punctuation', () => {
  assert.deepEqual(isPalindrome('A man, a plan, a canal: Panama!'), true);
  assert.deepEqual(isPalindrome('ab'), false);
});
