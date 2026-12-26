import test from 'node:test';
import assert from 'node:assert/strict';

// Evaluate postfix addition subtraction and multiplication
export function postfix(tokens) {
  const stack = [];
  for (const t of tokens) {
    if (Number.isFinite(t)) stack.push(t);
    else {
      if (stack.length < 2 || !['+', '-', '*'].includes(t)) return null;
      const b = stack.pop(), a = stack.pop();
      stack.push(t === '+' ? a + b : t === '-' ? a - b : a * b);
    }
  }
  return stack.length === 1 ? stack[0] : null;
}

test('Evaluate postfix addition subtraction and multiplication', () => {
  assert.deepEqual(postfix([5, 2, '-', 3, '*']), 9);
  assert.deepEqual(postfix([1, '+']), null);
  assert.deepEqual(postfix([1, 2]), null);
});
