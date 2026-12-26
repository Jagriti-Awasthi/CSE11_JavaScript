import test from 'node:test';
import assert from 'node:assert/strict';

// Search a row and column sorted rectangle
export function matrixHas(a, x) {
  let row = 0, col = (a[0]?.length ?? 0) - 1;
  while (row < a.length && col >= 0) {
    const cell = a[row][col];
    if (cell === x) return true;
    if (cell > x) col--;
    else row++;
  }
  return false;
}

test('Search a row and column sorted rectangle', () => {
  assert.deepEqual(matrixHas([[1, 4], [2, 5]], 2), true);
  assert.deepEqual(matrixHas([[1, 4], [2, 5]], 3), false);
  assert.deepEqual(matrixHas([], 1), false);
});
