import test from 'node:test';
import assert from 'node:assert/strict';

// Find the next strictly greater value to the right
export function nextGreater(a) {
  const out = Array(a.length).fill(null), stack = [];
  for (const [i, x] of a.entries()) {
    while (stack.length && a[stack.at(-1)] < x) out[stack.pop()] = x;
    stack.push(i);
  }
  return out;
}

test('Find the next strictly greater value to the right', () => {
  assert.deepEqual(nextGreater([2, 2, 4, 1]), [4, 4, null, null]);
  assert.deepEqual(nextGreater([]), []);
});
