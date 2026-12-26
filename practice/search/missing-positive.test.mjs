import test from 'node:test';
import assert from 'node:assert/strict';

// Find the first missing positive in linear time
export function missingPositive(a) {
  const present = new Set(a);
  let i = 1;
  while (present.has(i)) i++;
  return i;
}

test('Find the first missing positive in linear time', () => {
  assert.deepEqual(missingPositive([3, 4, -1, 1]), 2);
  assert.deepEqual(missingPositive([]), 1);
  assert.deepEqual(missingPositive([1, 1, 2]), 3);
});
