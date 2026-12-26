import test from 'node:test';
import assert from 'node:assert/strict';

// Mirror a tree with explicit null children in nested binary trees
export function mirror(tree) {
  if (!tree) return null;
  const [v, l, r] = tree;
  return [v, mirror(r), mirror(l)];
}

test('Mirror a tree with explicit null children in nested binary trees', () => {
  assert.deepEqual(mirror([4, [2, [1], [3]], [6]]), [4, [6, null, null], [2, [3, null, null], [1, null, null]]]);
  assert.deepEqual(mirror(null), null);
});
