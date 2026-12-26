import test from 'node:test';
import assert from 'node:assert/strict';

// Compute edit distance with a rolling row
export function editDistance(a, b) {
  let prev = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 0; i < a.length; i++) {
    const row = [i + 1];
    for (let j = 0; j < b.length; j++) {
      row.push(a[i] === b[j] ? prev[j] : 1 + Math.min(prev[j], prev[j + 1], row[j]));
    }
    prev = row;
  }
  return prev.at(-1);
}

test('Compute edit distance with a rolling row', () => {
  assert.deepEqual(editDistance('kitten', 'sitting'), 3);
  assert.deepEqual(editDistance('', 'abc'), 3);
  assert.deepEqual(editDistance('book', 'book'), 0);
});
