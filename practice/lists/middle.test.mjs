import test from 'node:test';
import assert from 'node:assert/strict';

// Find the second middle value using two pointers
export function middle(head) {
  let slow = head, fast = head;
  while (fast?.[1]) {
    slow = slow[1];
    fast = fast[1][1];
  }
  return slow?.[0];
}

test('Find the second middle value using two pointers', () => {
  assert.deepEqual(middle([1, [2, [3, null]]]), 2);
  assert.deepEqual(middle([1, [2, null]]), 2);
  assert.deepEqual(middle(null), undefined);
});
