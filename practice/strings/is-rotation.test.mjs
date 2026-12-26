import test from 'node:test';
import assert from 'node:assert/strict';

// Test for a cyclic string rotation
export function isRotation(a, b) {
  return a.length === b.length && (a + a).includes(b);
}

test('Test for a cyclic string rotation', () => {
  assert.deepEqual(isRotation('water', 'terwa'), true);
  assert.deepEqual(isRotation('ab', 'aba'), false);
  assert.deepEqual(isRotation('', ''), true);
});
