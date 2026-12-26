import test from 'node:test';
import assert from 'node:assert/strict';

// Compute stock spans including equal prices
export function stockSpan(a) {
  const stack = [];
  return a.map((x, i) => {
    while (stack.length && a[stack.at(-1)] <= x) stack.pop();
    const span = i - (stack.at(-1) ?? -1);
    stack.push(i);
    return span;
  });
}

test('Compute stock spans including equal prices', () => {
  assert.deepEqual(stockSpan([100, 80, 60, 70, 60, 75, 85]), [1, 1, 1, 2, 1, 4, 6]);
  assert.deepEqual(stockSpan([5, 5]), [1, 2]);
});
