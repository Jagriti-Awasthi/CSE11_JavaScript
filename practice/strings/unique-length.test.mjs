import test from 'node:test';
import assert from 'node:assert/strict';

// Measure the longest substring without repeated characters
export function uniqueLength(s) {
  const last = new Map();
  let start = 0, best = 0;
  for (const [i, c] of [...s].entries()) {
    start = Math.max(start, (last.get(c) ?? -1) + 1);
    best = Math.max(best, i - start + 1);
    last.set(c, i);
  }
  return best;
}

test('Measure the longest substring without repeated characters', () => {
  assert.deepEqual(uniqueLength('abba'), 2);
  assert.deepEqual(uniqueLength('abcabcbb'), 3);
  assert.deepEqual(uniqueLength(''), 0);
});
