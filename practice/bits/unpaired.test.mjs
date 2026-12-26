import test from 'node:test';
import assert from 'node:assert/strict';

// Find the unpaired signed integer among pairs
export function unpaired(values) {
  return values.reduce((result, x) => result ^ x, 0);
}

test('Find the unpaired signed integer among pairs', () => {
  assert.deepEqual(unpaired([7, 1, 7, 2, 2]), 1);
  assert.deepEqual(unpaired([-5]), -5);
});
