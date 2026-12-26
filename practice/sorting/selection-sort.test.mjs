import test from 'node:test';
import assert from 'node:assert/strict';

// Implement selection sort on a copy of the input
export function selectionSort(values) {
  const a = [...values];
  for (let i = 0; i < a.length; i++) {
    let min = i;
    for (let j = i + 1; j < a.length; j++) if (a[j] < a[min]) min = j;
    [a[i], a[min]] = [a[min], a[i]];
  }
  return a;
}

test('Implement selection sort on a copy of the input', () => {
  assert.deepEqual(selectionSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(selectionSort([]), []);
  assert.deepEqual(selectionSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(selectionSort([1, 2]), [1, 2]);
});
