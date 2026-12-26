import test from 'node:test';
import assert from 'node:assert/strict';

// Measure height in edges in nested binary trees
export function height(tree) {
  if (!tree) return -1;
  const [, l, r] = tree;
  return 1 + Math.max(height(l), height(r));
}

test('Measure height in edges in nested binary trees', () => {
  assert.deepEqual(height([4, [2, [1], [3]], [6]]), 2);
  assert.deepEqual(height(null), -1);
});
