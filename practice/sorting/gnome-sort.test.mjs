import test from 'node:test';
import assert from 'node:assert/strict';

// Implement gnome sort on a copy of the input
export function gnomeSort(values) {
  const a = [...values];
  let i = 1;
  while (i < a.length) {
    if (!i || a[i - 1] <= a[i]) i++;
    else {
      [a[i], a[i - 1]] = [a[i - 1], a[i]];
      i--;
    }
  }
  return a;
}

test('Implement gnome sort on a copy of the input', () => {
  assert.deepEqual(gnomeSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(gnomeSort([]), []);
  assert.deepEqual(gnomeSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(gnomeSort([1, 2]), [1, 2]);
});
