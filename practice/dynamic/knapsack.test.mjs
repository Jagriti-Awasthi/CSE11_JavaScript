import test from 'node:test';
import assert from 'node:assert/strict';

// Solve zero-one knapsack for weight and value pairs
export function knapsack(items, capacity) {
  const dp = Array(capacity + 1).fill(0);
  for (const [weight, value] of items) {
    for (let j = capacity; j >= weight; j--) {
      dp[j] = Math.max(dp[j], dp[j - weight] + value);
    }
  }
  return dp[capacity];
}

test('Solve zero-one knapsack for weight and value pairs', () => {
  assert.deepEqual(knapsack([[2, 3], [3, 4], [4, 5]], 5), 7);
  assert.deepEqual(knapsack([[1, 2]], 3), 2);
  assert.deepEqual(knapsack([], 0), 0);
});
