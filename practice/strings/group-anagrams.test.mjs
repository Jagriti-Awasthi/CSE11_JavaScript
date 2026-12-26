import test from 'node:test';
import assert from 'node:assert/strict';

// Group anagrams by sorted code points
export function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = [...word].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}

test('Group anagrams by sorted code points', () => {
  assert.deepEqual(groupAnagrams(['eat', 'bat', 'tea']), [['eat', 'tea'], ['bat']]);
  assert.deepEqual(groupAnagrams([]), []);
});
