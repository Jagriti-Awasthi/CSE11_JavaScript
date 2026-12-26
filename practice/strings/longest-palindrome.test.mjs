import test from 'node:test';
import assert from 'node:assert/strict';

// Expand around centres to find the longest palindrome
export function longestPalindrome(s) {
  const a = [...s];
  let start = 0, size = 0;
  for (let i = 0; i < a.length; i++) {
    for (let j of [i, i + 1]) {
      let l = i;
      while (l >= 0 && j < a.length && a[l] === a[j]) {
        if (j - l + 1 > size) { start = l; size = j - l + 1; }
        l--; j++;
      }
    }
  }
  return a.slice(start, start + size).join('');
}

test('Expand around centres to find the longest palindrome', () => {
  assert.deepEqual(longestPalindrome('cbbd'), 'bb');
  assert.deepEqual(longestPalindrome('racecar'), 'racecar');
  assert.deepEqual(longestPalindrome(''), '');
});
