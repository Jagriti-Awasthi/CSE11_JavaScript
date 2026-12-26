import test from 'node:test';
import assert from 'node:assert/strict';

// Implement postorder traversal of nested binary trees
export function postorder(tree) {
  if (!tree) return [];
  const [value, left, right] = tree;
  return [...postorder(left), ...postorder(right), value];
}

test('Implement postorder traversal of nested binary trees', () => {
  assert.deepEqual(postorder([4, [2, [1], [3]], [6]]), [1, 3, 2, 6, 4]);
  assert.deepEqual(postorder(null), []);
});
