import test from 'node:test';
import assert from 'node:assert/strict';

// Verify one-to-one character substitutions
export function isIsomorphic(a, b) {
  const x = [...a], y = [...b];
  if (x.length !== y.length) return false;
  const map = new Map(x.map((c, i) => [c, y[i]]));
  return map.size === new Set(y).size && x.every((c, i) => map.get(c) === y[i]);
}

test('Verify one-to-one character substitutions', () => {
  assert.deepEqual(isIsomorphic('egg', 'add'), true);
  assert.deepEqual(isIsomorphic('ab', 'aa'), false);
  assert.deepEqual(isIsomorphic('foo', 'bar'), false);
});
