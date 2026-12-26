import test from 'node:test';
import assert from 'node:assert/strict';

// Implement insertion sort on a copy of the input
export function insertionSort(values) {
  const a = [...values];
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i;
    while (j > 0 && a[j - 1] > key) { a[j] = a[j - 1]; j--; }
    a[j] = key;
  }
  return a;
}

test('Implement insertion sort on a copy of the input', () => {
  assert.deepEqual(insertionSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(insertionSort([]), []);
  assert.deepEqual(insertionSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(insertionSort([1, 2]), [1, 2]);
});
