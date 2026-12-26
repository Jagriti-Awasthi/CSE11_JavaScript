import test from 'node:test';
import assert from 'node:assert/strict';

// Sum node values in nested binary trees
export function treeSum(tree) {
  if (!tree) return 0;
  const [v, l, r] = tree;
  return v + treeSum(l) + treeSum(r);
}

test('Sum node values in nested binary trees', () => {
  assert.deepEqual(treeSum([4, [2, [1], [3]], [6]]), 16);
  assert.deepEqual(treeSum(null), 0);
});
