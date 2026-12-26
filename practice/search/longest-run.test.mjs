import test from 'node:test';
import assert from 'node:assert/strict';

// Detect the longest consecutive integer run
export function longestRun(a) {
  const values = new Set(a);
  let best = 0;
  for (const x of values) {
    if (values.has(x - 1)) continue;
    let y = x + 1;
    while (values.has(y)) y++;
    best = Math.max(best, y - x);
  }
  return best;
}

test('Detect the longest consecutive integer run', () => {
  assert.deepEqual(longestRun([4, 1, 3, 3, 2, 9]), 4);
  assert.deepEqual(longestRun([]), 0);
});
