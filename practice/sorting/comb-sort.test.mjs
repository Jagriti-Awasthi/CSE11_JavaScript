import test from 'node:test';
import assert from 'node:assert/strict';

// Implement comb sort on a copy of the input
export function combSort(values) {
  const a = [...values];
  let gap = a.length, swapped = true;
  while (gap > 1 || swapped) {
    gap = Math.max(1, Math.floor(gap / 1.3));
    swapped = false;
    for (let i = gap; i < a.length; i++) {
      if (a[i - gap] <= a[i]) continue;
      [a[i], a[i - gap]] = [a[i - gap], a[i]];
      swapped = true;
    }
  }
  return a;
}

test('Implement comb sort on a copy of the input', () => {
  assert.deepEqual(combSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(combSort([]), []);
  assert.deepEqual(combSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(combSort([1, 2]), [1, 2]);
});
