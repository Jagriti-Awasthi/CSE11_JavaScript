import test from 'node:test';
import assert from 'node:assert/strict';

// Reverse a linked list without changing the input
export function reverse(head) {
  let result = null;
  for (let p = head; p; p = p[1]) result = [p[0], result];
  return result;
}

test('Reverse a linked list without changing the input', () => {
  assert.deepEqual(reverse([1, [2, [3, null]]]), [3, [2, [1, null]]]);
  assert.deepEqual(reverse(null), null);
});
