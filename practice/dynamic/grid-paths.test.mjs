import test from 'node:test';
import assert from 'node:assert/strict';

// Count right and down paths avoiding blocked cells
export function gridPaths(grid) {
  if (!grid[0]?.length) return 0;
  const dp = Array(grid[0].length).fill(0);
  dp[0] = 1;
  for (const row of grid) {
    row.forEach((blocked, i) => { dp[i] = blocked ? 0 : dp[i] + (dp[i - 1] ?? 0); });
  }
  return dp.at(-1);
}

test('Count right and down paths avoiding blocked cells', () => {
  assert.deepEqual(gridPaths([[0, 0], [0, 0]]), 2);
  assert.deepEqual(gridPaths([[0, 1], [0, 0]]), 1);
  assert.deepEqual(gridPaths([[1]]), 0);
});
