import test from 'node:test';
import assert from 'node:assert/strict';

// Collapse adjacent duplicate list nodes
export function collapse(head) {
  if (!head) return null;
  let next = head[1];
  while (next && next[0] === head[0]) next = next[1];
  return [head[0], collapse(next)];
}

test('Collapse adjacent duplicate list nodes', () => {
  assert.deepEqual(collapse([1, [1, [2, null]]]), [1, [2, null]]);
  assert.deepEqual(collapse(null), null);
});
