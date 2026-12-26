import test from 'node:test';
import assert from 'node:assert/strict';

// Find the smallest node value in nested binary trees
export function treeMin(tree) {
  if (!tree) return Infinity;
  const [v, l, r] = tree;
  return Math.min(v, treeMin(l), treeMin(r));
}

test('Find the smallest node value in nested binary trees', () => {
  assert.deepEqual(treeMin([4, [2, [1], [3]], [6]]), 1);
  assert.deepEqual(treeMin(null), Infinity);
});
