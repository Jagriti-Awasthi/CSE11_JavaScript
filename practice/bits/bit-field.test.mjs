import test from 'node:test';
import assert from 'node:assert/strict';

// Extract a bit field by offset and width
export function bitField(n, offset, width) {
  if (![offset, width].every(Number.isInteger) || offset < 0 || width < 1 || offset + width > 32) return null;
  return ((n >>> offset) & (2 ** width - 1)) >>> 0;
}

test('Extract a bit field by offset and width', () => {
  assert.deepEqual(bitField(0b110110, 1, 3), 3);
  assert.deepEqual(bitField(-1, 0, 32), 4294967295);
  assert.deepEqual(bitField(1, 31, 2), null);
});
