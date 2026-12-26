import test from 'node:test';
import assert from 'node:assert/strict';

// Find the first unique character
export function firstUnique(s) {
  const counts = new Map();
  for (const c of s) counts.set(c, (counts.get(c) ?? 0) + 1);
  for (const c of s) if (counts.get(c) === 1) return c;
  return null;
}

test('Find the first unique character', () => {
  assert.deepEqual(firstUnique('aabbc'), 'c');
  assert.deepEqual(firstUnique('😀a😀'), 'a');
  assert.deepEqual(firstUnique('aa'), null);
});
