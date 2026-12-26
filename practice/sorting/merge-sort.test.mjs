import test from 'node:test';
import assert from 'node:assert/strict';

// Implement merge sort on a copy of the input
export function mergeSort(values) {
  const a = [...values];
  if (a.length < 2) return a;
  const m = a.length >> 1;
  const left = mergeSort(a.slice(0, m)), right = mergeSort(a.slice(m));
  let i = 0, j = 0;
  return a.map(() => {
    if (j === right.length || (i < left.length && left[i] <= right[j])) return left[i++];
    return right[j++];
  });
}

test('Implement merge sort on a copy of the input', () => {
  assert.deepEqual(mergeSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(mergeSort([]), []);
  assert.deepEqual(mergeSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(mergeSort([1, 2]), [1, 2]);
});
