import test from 'node:test';
import assert from 'node:assert/strict';

// List nonzero entries as sparse coordinate triples
export function sparse(a) {
  return a.flatMap((row, i) => row.flatMap((x, j) => x === 0 ? [] : [[i, j, x]]));
}

test('List nonzero entries as sparse coordinate triples', () => {
  assert.deepEqual(sparse([[0, 4], [-1, 0]]), [[0, 1, 4], [1, 0, -1]]);
  assert.deepEqual(sparse([[0]]), []);
});
