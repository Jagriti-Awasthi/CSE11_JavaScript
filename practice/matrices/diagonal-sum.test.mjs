import test from 'node:test';
import assert from 'node:assert/strict';

// Sum both diagonals of a square without repeating the centre
export function diagonalSum(a) {
  return a.reduce((sum, row, i) => {
    const j = a.length - i - 1;
    return sum + row[i] + (i === j ? 0 : row[j]);
  }, 0);
}

test('Sum both diagonals of a square without repeating the centre', () => {
  assert.deepEqual(diagonalSum([[1, 2], [3, 4]]), 10);
  assert.deepEqual(diagonalSum([[5]]), 5);
});
