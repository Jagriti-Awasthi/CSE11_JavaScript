import test from 'node:test';
import assert from 'node:assert/strict';

// Reshape a rectangular matrix in row-major order
export function reshape(a, rows, cols) {
  const cells = a.flat();
  if (rows < 1 || cols < 1 || rows * cols !== cells.length) return null;
  return Array.from({length: rows}, (_, i) => cells.slice(i * cols, (i + 1) * cols));
}

test('Reshape a rectangular matrix in row-major order', () => {
  assert.deepEqual(reshape([[1, 2, 3, 4]], 2, 2), [[1, 2], [3, 4]]);
  assert.deepEqual(reshape([[1]], 2, 1), null);
});
