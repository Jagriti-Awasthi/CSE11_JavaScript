import test from 'node:test';
import assert from 'node:assert/strict';

// Count live neighbours in a binary grid
export function neighbours(a) {
  return a.map((row, i) => row.map((_, j) => {
    let count = 0;
    for (let r = i - 1; r <= i + 1; r++) {
      for (let c = j - 1; c <= j + 1; c++) {
        if (r !== i || c !== j) count += a[r]?.[c] ?? 0;
      }
    }
    return count;
  }));
}

test('Count live neighbours in a binary grid', () => {
  assert.deepEqual(neighbours([[1, 0], [0, 1]]), [[1, 2], [2, 1]]);
  assert.deepEqual(neighbours([[1]]), [[0]]);
});
