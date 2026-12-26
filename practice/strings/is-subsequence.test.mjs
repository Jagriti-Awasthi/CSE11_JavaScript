import test from 'node:test';
import assert from 'node:assert/strict';

// Check whether a string is a subsequence
export function isSubsequence(needle, text) {
  const chars = [...needle];
  let i = 0;
  for (const c of text) if (chars[i] === c) i++;
  return i === chars.length;
}

test('Check whether a string is a subsequence', () => {
  assert.deepEqual(isSubsequence('abc', 'axbyc'), true);
  assert.deepEqual(isSubsequence('aa', 'a'), false);
  assert.deepEqual(isSubsequence('', ''), true);
});
