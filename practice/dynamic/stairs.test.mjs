import test from 'node:test';
import assert from 'node:assert/strict';

// Count ways to climb stairs with one or two steps
export function stairs(n) {
  let a = 1, b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  return a;
}

test('Count ways to climb stairs with one or two steps', () => {
  assert.deepEqual(stairs(0), 1);
  assert.deepEqual(stairs(4), 5);
});
