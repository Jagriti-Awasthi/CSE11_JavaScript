import test from 'node:test';
import assert from 'node:assert/strict';

// Extract the longest common prefix
export function commonPrefix(words) {
  const prefix = [...(words[0] ?? '')];
  for (const word of words) {
    const chars = [...word];
    let i = 0;
    while (i < prefix.length && prefix[i] === chars[i]) i++;
    prefix.length = i;
  }
  return prefix.join('');
}

test('Extract the longest common prefix', () => {
  assert.deepEqual(commonPrefix(['flower', 'flow', 'flight']), 'fl');
  assert.deepEqual(commonPrefix([]), '');
  assert.deepEqual(commonPrefix(['a', 'b']), '');
});
