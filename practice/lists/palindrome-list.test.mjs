import test from 'node:test';
import assert from 'node:assert/strict';

// Check a linked list for palindrome order
export function palindromeList(head) {
  const values = [];
  for (let p = head; p; p = p[1]) values.push(p[0]);
  for (let p = head; p; p = p[1]) if (p[0] !== values.pop()) return false;
  return true;
}

test('Check a linked list for palindrome order', () => {
  assert.deepEqual(palindromeList([1, [2, [3, null]]]), false);
  assert.deepEqual(palindromeList([1, [2, [1, null]]]), true);
  assert.deepEqual(palindromeList(null), true);
});
