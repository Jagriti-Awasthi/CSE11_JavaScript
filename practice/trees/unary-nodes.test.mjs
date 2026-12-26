import test from 'node:test';
import assert from 'node:assert/strict';

// Count nodes with exactly one child in nested binary trees
export function unaryNodes(tree) {
  if (!tree) return 0;
  const [, l, r] = tree;
  return Number(Boolean(l) !== Boolean(r)) + unaryNodes(l) + unaryNodes(r);
}

test('Count nodes with exactly one child in nested binary trees', () => {
  assert.deepEqual(unaryNodes([4, [2, [1], [3]], [6]]), 0);
  assert.deepEqual(unaryNodes(null), 0);
  assert.deepEqual(unaryNodes([1, [2]]), 1);
});
