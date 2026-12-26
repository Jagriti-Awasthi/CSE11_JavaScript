import test from 'node:test';
import assert from 'node:assert/strict';

// Calculate products excluding each position without division
export function exceptSelf(values) {
  const result = [];
  let prefix = 1;
  for (const x of values) {
    result.push(prefix);
    prefix *= x;
  }
  let suffix = 1;
  for (let i = values.length - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= values[i];
  }
  return result;
}

test('Calculate products excluding each position without division', () => {
  assert.deepEqual(exceptSelf([2, 3, 4]), [12, 8, 6]);
  assert.deepEqual(exceptSelf([0, 3, 0]), [0, 0, 0]);
  assert.deepEqual(exceptSelf([3, 0, 2]), [0, 6, 0]);
});
