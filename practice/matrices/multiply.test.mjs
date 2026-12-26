import test from 'node:test';
import assert from 'node:assert/strict';

// Multiply compatible rectangular matrices
export function multiply(a, b) {
  if (!a.length || !b.length || a[0].length !== b.length) return null;
  return a.map(row => b[0].map((_, j) =>
    row.reduce((sum, x, k) => sum + x * b[k][j], 0)));
}

test('Multiply compatible rectangular matrices', () => {
  assert.deepEqual(multiply([[2, 3]], [[1], [4]]), [[14]]);
  assert.deepEqual(multiply([[1]], [[1], [2]]), null);
});
