import test from 'node:test';
import assert from 'node:assert/strict';

// Implement pancake sort on a copy of the input
export function pancakeSort(values) {
  const a = [...values];
  function flip(n) {
    for (let i = 0, j = n - 1; i < j; i++, j--) [a[i], a[j]] = [a[j], a[i]];
  }
  for (let n = a.length; n > 1; n--) {
    let max = 0;
    for (let i = 1; i < n; i++) if (a[i] > a[max]) max = i;
    if (max === n - 1) continue;
    flip(max + 1);
    flip(n);
  }
  return a;
}

test('Implement pancake sort on a copy of the input', () => {
  assert.deepEqual(pancakeSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(pancakeSort([]), []);
  assert.deepEqual(pancakeSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(pancakeSort([1, 2]), [1, 2]);
});
