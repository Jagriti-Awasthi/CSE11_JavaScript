import test from 'node:test';
import assert from 'node:assert/strict';

// Segment text using dictionary words
export function wordBreak(s, words) {
  const reachable = new Set([0]);
  for (let i = 0; i < s.length; i++) {
    if (!reachable.has(i)) continue;
    for (const word of words) if (s.startsWith(word, i)) reachable.add(i + word.length);
  }
  return reachable.has(s.length);
}

test('Segment text using dictionary words', () => {
  assert.deepEqual(wordBreak('abc', ['ab', 'a', 'bc']), true);
  assert.deepEqual(wordBreak('abc', ['a', 'b']), false);
});
