import test from 'node:test';
import assert from 'node:assert/strict';

// Compare text after applying backspace markers
export function sameText(a, b) {
  function edit(s) {
    const stack = [];
    for (const c of s) {
      if (c === '<') stack.pop();
      else stack.push(c);
    }
    return stack.join('');
  }
  return edit(a) === edit(b);
}

test('Compare text after applying backspace markers', () => {
  assert.deepEqual(sameText('ab<c', 'ac'), true);
  assert.deepEqual(sameText('<<a', 'b'), false);
});
