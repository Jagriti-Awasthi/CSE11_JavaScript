import test from 'node:test';
import assert from 'node:assert/strict';

// Encode consecutive characters as runs
export function encodeRuns(s) {
  const runs = [];
  for (const c of s) {
    if (runs.at(-1)?.[0] === c) runs.at(-1)[1]++;
    else runs.push([c, 1]);
  }
  return runs;
}

test('Encode consecutive characters as runs', () => {
  assert.deepEqual(encodeRuns('aa22a'), [['a', 2], ['2', 2], ['a', 1]]);
  assert.deepEqual(encodeRuns(''), []);
});
