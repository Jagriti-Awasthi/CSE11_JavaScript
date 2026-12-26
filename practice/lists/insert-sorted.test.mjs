import test from 'node:test';
import assert from 'node:assert/strict';

// Insert a value into a sorted list
export function insertSorted(head, x) {
  if (!head || head[0] >= x) return [x, head];
  return [head[0], insertSorted(head[1], x)];
}

test('Insert a value into a sorted list', () => {
  assert.deepEqual(insertSorted([1, [3, null]], 2), [1, [2, [3, null]]]);
  assert.deepEqual(insertSorted(null, 4), [4, null]);
});
