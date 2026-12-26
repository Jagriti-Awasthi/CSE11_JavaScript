import test from 'node:test';
import assert from 'node:assert/strict';

// Merge two sorted linked lists
export function mergeLists(a, b) {
  if (!a || !b) return a || b;
  if (a[0] <= b[0]) return [a[0], mergeLists(a[1], b)];
  return [b[0], mergeLists(a, b[1])];
}

test('Merge two sorted linked lists', () => {
  assert.deepEqual(mergeLists([1, [3, null]], [2, null]), [1, [2, [3, null]]]);
  assert.deepEqual(mergeLists(null, null), null);
});
