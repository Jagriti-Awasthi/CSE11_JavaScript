import test from 'node:test';
import assert from 'node:assert/strict';

// Cancel adjacent identical characters repeatedly
export function cancelPairs(s) {
  const stack = [];
  for (const c of s) {
    if (stack.at(-1) === c) stack.pop();
    else stack.push(c);
  }
  return stack.join('');
}

test('Cancel adjacent identical characters repeatedly', () => {
  assert.deepEqual(cancelPairs('abbaca'), 'ca');
  assert.deepEqual(cancelPairs('abba'), '');
});
