import test from 'node:test';
import assert from 'node:assert/strict';

// Check if a pop order can follow a given push order
export function validPops(pushes, pops) {
  const stack = [];
  let i = 0;
  for (const x of pushes) {
    stack.push(x);
    while (stack.length && i < pops.length && stack.at(-1) === pops[i]) {
      stack.pop();
      i++;
    }
  }
  return !stack.length && i === pops.length;
}

test('Check if a pop order can follow a given push order', () => {
  assert.deepEqual(validPops([1, 2, 3], [2, 3, 1]), true);
  assert.deepEqual(validPops([1, 2, 3], [3, 1, 2]), false);
});
