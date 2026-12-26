import test from 'node:test';
import assert from 'node:assert/strict';

// Implement inorder traversal of nested binary trees
export function inorder(tree) {
  if (!tree) return [];
  const [value, left, right] = tree;
  return [...inorder(left), value, ...inorder(right)];
}

test('Implement inorder traversal of nested binary trees', () => {
  assert.deepEqual(inorder([4, [2, [1], [3]], [6]]), [1, 2, 3, 4, 6]);
  assert.deepEqual(inorder(null), []);
});
