import test from 'node:test';
import assert from 'node:assert/strict';

// Measure Hamming distance between two 32-bit words
export function hamming(a, b) {
  const bits = ((a ^ b) >>> 0).toString(2);
  return [...bits].filter(bit => bit === '1').length;
}

test('Measure Hamming distance between two 32-bit words', () => {
  assert.deepEqual(hamming(1, 4), 2);
  assert.deepEqual(hamming(0, -1), 32);
  assert.deepEqual(hamming(5, 5), 0);
});
