import test from 'node:test';
import assert from 'node:assert/strict';

// Read the kth value from the end in one pass
export function fromEnd(head, k) {
  if (!Number.isInteger(k) || k < 1) return undefined;
  let ahead = head;
  while (k--) {
    if (!ahead) return undefined;
    ahead = ahead[1];
  }
  while (ahead) { ahead = ahead[1]; head = head[1]; }
  return head[0];
}

test('Read the kth value from the end in one pass', () => {
  assert.deepEqual(fromEnd([1, [2, [3, null]]], 2), 2);
  assert.deepEqual(fromEnd([1, [2, [3, null]]], 4), undefined);
});
