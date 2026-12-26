import test from 'node:test';
import assert from 'node:assert/strict';

// Check symmetry across the main diagonal
export function symmetric(a) {
  return a.every((row, i) => row.length === a.length &&
    row.every((x, j) => x === a[j][i]));
}

test('Check symmetry across the main diagonal', () => {
  assert.deepEqual(symmetric([[1, 2], [2, 3]]), true);
  assert.deepEqual(symmetric([[1, 2]]), false);
  assert.deepEqual(symmetric([[1, 2], [3, 4]]), false);
});
