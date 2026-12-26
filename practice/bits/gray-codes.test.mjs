import test from 'node:test';
import assert from 'node:assert/strict';

// Generate reflected Gray codes up to sixteen bits
export function grayCodes(width) {
  if (!Number.isInteger(width) || width < 0 || width > 16) return [];
  return Array.from({length: 2 ** width}, (_, i) => i ^ (i >>> 1));
}

test('Generate reflected Gray codes up to sixteen bits', () => {
  assert.deepEqual(grayCodes(2), [0, 1, 3, 2]);
  assert.deepEqual(grayCodes(0), [0]);
  assert.deepEqual(grayCodes(17), []);
});
