import test from 'node:test';
import assert from 'node:assert/strict';

// Validate nested brackets while ignoring ordinary text
export function balanced(s) {
  const stack = [];
  const pairs = {')': '(', ']': '[', '}': '{'};
  for (const c of s) {
    if ('([{'.includes(c)) stack.push(c);
    else if (pairs[c] && stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}

test('Validate nested brackets while ignoring ordinary text', () => {
  assert.deepEqual(balanced('[(x)]'), true);
  assert.deepEqual(balanced('([)]'), false);
  assert.deepEqual(balanced('('), false);
});
