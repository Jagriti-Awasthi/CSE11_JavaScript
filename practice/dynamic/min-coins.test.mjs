import test from 'node:test';
import assert from 'node:assert/strict';

// Find the minimum number of positive coins for an amount
export function minCoins(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (const c of coins) {
    for (let j = c; j <= amount; j++) dp[j] = Math.min(dp[j], dp[j - c] + 1);
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

test('Find the minimum number of positive coins for an amount', () => {
  assert.deepEqual(minCoins([1, 3, 4], 6), 2);
  assert.deepEqual(minCoins([2], 3), -1);
  assert.deepEqual(minCoins([], 0), 0);
});
