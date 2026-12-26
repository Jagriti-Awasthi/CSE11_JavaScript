import test from 'node:test';
import assert from 'node:assert/strict';

// Swap consecutive linked list nodes in pairs
export function swapNodes(head) {
  if (!head?.[1]) return head;
  const [a, [b, rest]] = head;
  return [b, [a, swapNodes(rest)]];
}

test('Swap consecutive linked list nodes in pairs', () => {
  assert.deepEqual(swapNodes([1, [2, [3, null]]]), [2, [1, [3, null]]]);
  assert.deepEqual(swapNodes(null), null);
});
