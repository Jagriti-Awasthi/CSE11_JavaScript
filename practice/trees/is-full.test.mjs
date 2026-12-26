import test from 'node:test';
import assert from 'node:assert/strict';

// Check the full binary tree property in nested binary trees
export function isFull(tree) {
  if (!tree) return true;
  const [, l, r] = tree;
  return Boolean(l) === Boolean(r) && isFull(l) && isFull(r);
}

test('Check the full binary tree property in nested binary trees', () => {
  assert.deepEqual(isFull([4, [2, [1], [3]], [6]]), true);
  assert.deepEqual(isFull(null), true);
  assert.deepEqual(isFull([1, [2]]), false);
});
