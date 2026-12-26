import test from 'node:test';
import assert from 'node:assert/strict';

// Implement shell sort on a copy of the input
export function shellSort(values) {
  const a = [...values];
  for (let gap = a.length >> 1; gap; gap >>= 1) {
    for (let i = gap; i < a.length; i++) {
      const key = a[i];
      let j = i;
      while (j >= gap && a[j - gap] > key) { a[j] = a[j - gap]; j -= gap; }
      a[j] = key;
    }
  }
  return a;
}

test('Implement shell sort on a copy of the input', () => {
  assert.deepEqual(shellSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(shellSort([]), []);
  assert.deepEqual(shellSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(shellSort([1, 2]), [1, 2]);
});
