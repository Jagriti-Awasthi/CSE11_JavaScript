import test from 'node:test';
import assert from 'node:assert/strict';

// Find the largest rectangle in a nonnegative histogram
export function maxRectangle(a) {
  const stack = [-1];
  let best = 0;
  for (const [i, h] of [...a, 0].entries()) {
    while (stack.length > 1 && a[stack.at(-1)] > h) {
      const height = a[stack.pop()];
      best = Math.max(best, height * (i - stack.at(-1) - 1));
    }
    stack.push(i);
  }
  return best;
}

test('Find the largest rectangle in a nonnegative histogram', () => {
  assert.deepEqual(maxRectangle([2, 1, 5, 6, 2, 3]), 10);
  assert.deepEqual(maxRectangle([2, 2]), 4);
  assert.deepEqual(maxRectangle([]), 0);
});
