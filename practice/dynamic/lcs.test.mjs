import test from 'node:test';
import assert from 'node:assert/strict';

// Compute longest common subsequence length
export function lcs(a, b) {
  let prev = Array(b.length + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    const row = [0];
    for (let j = 0; j < b.length; j++) {
      row.push(a[i] === b[j] ? prev[j] + 1 : Math.max(prev[j + 1], row[j]));
    }
    prev = row;
  }
  return prev.at(-1);
}

test('Compute longest common subsequence length', () => {
  assert.deepEqual(lcs('abcde', 'ace'), 3);
  assert.deepEqual(lcs('ab', 'ba'), 1);
  assert.deepEqual(lcs('', 'a'), 0);
});
