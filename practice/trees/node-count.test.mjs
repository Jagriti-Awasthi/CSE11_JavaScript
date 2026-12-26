import test from 'node:test';
import assert from 'node:assert/strict';

// Count all nodes in nested binary trees
export function nodeCount(tree) {
  if (!tree) return 0;
  const [, l, r] = tree;
  return 1 + nodeCount(l) + nodeCount(r);
}

test('Count all nodes in nested binary trees', () => {
  assert.deepEqual(nodeCount([4, [2, [1], [3]], [6]]), 5);
  assert.deepEqual(nodeCount(null), 0);
});
