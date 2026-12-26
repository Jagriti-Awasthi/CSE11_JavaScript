import test from 'node:test';
import assert from 'node:assert/strict';

// Implement quick sort on a copy of the input
export function quickSort(values) {
  const a = [...values];
  if (a.length < 2) return a;
  const pivot = a[a.length >> 1];
  const left = quickSort(a.filter(x => x < pivot));
  const right = quickSort(a.filter(x => x > pivot));
  return left.concat(a.filter(x => x === pivot), right);
}

test('Implement quick sort on a copy of the input', () => {
  assert.deepEqual(quickSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(quickSort([]), []);
  assert.deepEqual(quickSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(quickSort([1, 2]), [1, 2]);
});
