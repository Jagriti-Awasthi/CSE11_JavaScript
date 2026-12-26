import test from 'node:test';
import assert from 'node:assert/strict';

// Build a padded two-dimensional prefix sum table
export function prefixTable(a) {
  const sums = [Array((a[0]?.length ?? 0) + 1).fill(0)];
  for (const [i, row] of a.entries()) {
    let running = 0;
    sums.push([0, ...row.map((x, j) => {
      running += x;
      return running + sums[i][j + 1];
    })]);
  }
  return sums;
}

test('Build a padded two-dimensional prefix sum table', () => {
  assert.deepEqual(prefixTable([[1, 2], [3, 4]]), [[0, 0, 0], [0, 1, 3], [0, 4, 10]]);
  assert.deepEqual(prefixTable([]), [[0]]);
});
