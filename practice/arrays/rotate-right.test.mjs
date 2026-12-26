import test from 'node:test';
import assert from 'node:assert/strict';

// Rotate an array right by a signed integer distance
export function rotateRight(values, distance) {
  const n = values.length;
  if (!n) return [];
  const split = n - ((distance % n + n) % n);
  return values.slice(split).concat(values.slice(0, split));
}

test('Rotate an array right by a signed integer distance', () => {
  assert.deepEqual(rotateRight([1, 2, 3], 4), [3, 1, 2]);
  assert.deepEqual(rotateRight([1, 2, 3], -1), [2, 3, 1]);
  assert.deepEqual(rotateRight([], 1), []);
});
