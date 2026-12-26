import test from 'node:test';
import assert from 'node:assert/strict';

// Implement preorder traversal of nested binary trees
export function preorder(tree) {
  if (!tree) return [];
  const [value, left, right] = tree;
  return [value, ...preorder(left), ...preorder(right)];
}

test('Implement preorder traversal of nested binary trees', () => {
  assert.deepEqual(preorder([4, [2, [1], [3]], [6]]), [4, 2, 1, 3, 6]);
  assert.deepEqual(preorder(null), []);
});
