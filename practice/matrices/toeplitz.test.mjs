import test from 'node:test';
import assert from 'node:assert/strict';

// Test whether every descending diagonal is constant
export function toeplitz(a) {
  return a.every((row, i) => row.every((x, j) =>
    i === 0 || j === 0 || x === a[i - 1][j - 1]));
}

test('Test whether every descending diagonal is constant', () => {
  assert.deepEqual(toeplitz([[1, 2, 3], [9, 1, 2]]), true);
  assert.deepEqual(toeplitz([[1, 2], [2, 3]]), false);
});
