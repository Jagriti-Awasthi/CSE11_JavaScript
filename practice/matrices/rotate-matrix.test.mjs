import test from 'node:test';
import assert from 'node:assert/strict';

// Rotate a matrix clockwise by ninety degrees
export function rotateMatrix(a) {
  return (a[0] ?? []).map((_, j) => a.map(row => row[j]).reverse());
}

test('Rotate a matrix clockwise by ninety degrees', () => {
  assert.deepEqual(rotateMatrix([[1, 2, 3], [4, 5, 6]]), [[4, 1], [5, 2], [6, 3]]);
  assert.deepEqual(rotateMatrix([]), []);
});
