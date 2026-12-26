import test from 'node:test';
import assert from 'node:assert/strict';

// Clear rows and columns containing an original zero
export function zeroLines(a) {
  const rows = new Set(), cols = new Set();
  a.forEach((row, i) => row.forEach((x, j) => {
    if (x === 0) { rows.add(i); cols.add(j); }
  }));
  return a.map((row, i) => row.map((x, j) => rows.has(i) || cols.has(j) ? 0 : x));
}

test('Clear rows and columns containing an original zero', () => {
  assert.deepEqual(zeroLines([[1, 0], [2, 3]]), [[0, 0], [2, 0]]);
  assert.deepEqual(zeroLines([[1]]), [[1]]);
});
