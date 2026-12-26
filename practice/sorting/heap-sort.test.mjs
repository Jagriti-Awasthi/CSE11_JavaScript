import test from 'node:test';
import assert from 'node:assert/strict';

// Implement heap sort on a copy of the input
export function heapSort(values) {
  const a = [...values];
  function sink(i, end) {
    while (2 * i + 1 < end) {
      let child = 2 * i + 1;
      if (child + 1 < end && a[child + 1] > a[child]) child++;
      if (a[i] >= a[child]) break;
      [a[i], a[child]] = [a[child], a[i]];
      i = child;
    }
  }
  for (let i = (a.length >> 1) - 1; i >= 0; i--) sink(i, a.length);
  for (let i = a.length - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    sink(0, i);
  }
  return a;
}

test('Implement heap sort on a copy of the input', () => {
  assert.deepEqual(heapSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(heapSort([]), []);
  assert.deepEqual(heapSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(heapSort([1, 2]), [1, 2]);
});
