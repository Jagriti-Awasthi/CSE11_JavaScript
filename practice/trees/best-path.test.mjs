import test from 'node:test';
import assert from 'node:assert/strict';

// Find the maximum root-to-leaf sum in nested binary trees
export function bestPath(tree) {
  if (!tree) return -Infinity;
  const [v, l, r] = tree;
  return !l && !r ? v : v + Math.max(bestPath(l), bestPath(r));
}

test('Find the maximum root-to-leaf sum in nested binary trees', () => {
  assert.deepEqual(bestPath([4, [2, [1], [3]], [6]]), 10);
  assert.deepEqual(bestPath(null), -Infinity);
  assert.deepEqual(bestPath([-2, [-3]]), -5);
});
