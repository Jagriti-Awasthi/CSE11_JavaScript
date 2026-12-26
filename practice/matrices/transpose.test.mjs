import test from 'node:test';
import assert from 'node:assert/strict';

// Transpose a rectangular matrix
export function transpose(a) {
  return (a[0] ?? []).map((_, j) => a.map(row => row[j]));
}

test('Transpose a rectangular matrix', () => {
  assert.deepEqual(transpose([[1, 2], [3, 4]]), [[1, 3], [2, 4]]);
  assert.deepEqual(transpose([]), []);
});
