import test from 'node:test';
import assert from 'node:assert/strict';

// Count leaves in nested binary trees
export function leaves(tree) {
  if (!tree) return 0;
  const [, l, r] = tree;
  return !l && !r ? 1 : leaves(l) + leaves(r);
}

test('Count leaves in nested binary trees', () => {
  assert.deepEqual(leaves([4, [2, [1], [3]], [6]]), 3);
  assert.deepEqual(leaves(null), 0);
});
