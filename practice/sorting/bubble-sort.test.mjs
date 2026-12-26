import test from 'node:test';
import assert from 'node:assert/strict';

// Implement bubble sort on a copy of the input
export function bubbleSort(values) {
  const a = [...values];
  for (let end = a.length - 1; end > 0; end--) {
    let changed = false;
    for (let i = 0; i < end; i++) {
      if (a[i] <= a[i + 1]) continue;
      [a[i], a[i + 1]] = [a[i + 1], a[i]];
      changed = true;
    }
    if (!changed) break;
  }
  return a;
}

test('Implement bubble sort on a copy of the input', () => {
  assert.deepEqual(bubbleSort([4, -2, 12, 4, 0]), [-2, 0, 4, 4, 12]);
  assert.deepEqual(bubbleSort([]), []);
  assert.deepEqual(bubbleSort([3, 2, 1]), [1, 2, 3]);
  assert.deepEqual(bubbleSort([1, 2]), [1, 2]);
});
