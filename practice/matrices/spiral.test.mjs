import test from 'node:test';
import assert from 'node:assert/strict';

// Traverse a rectangle in clockwise spiral order
export function spiral(a) {
  const rows = a.map(row => [...row]);
  const out = [];
  while (rows.length && rows[0].length) {
    out.push(...rows.shift());
    for (const row of rows) out.push(row.pop());
    if (rows.length) out.push(...rows.pop().reverse());
    for (let i = rows.length - 1; i >= 0; i--) {
      if (rows[i].length) out.push(rows[i].shift());
    }
  }
  return out;
}

test('Traverse a rectangle in clockwise spiral order', () => {
  assert.deepEqual(spiral([[1, 2, 3], [4, 5, 6]]), [1, 2, 3, 6, 5, 4]);
  assert.deepEqual(spiral([[1], [2], [3]]), [1, 2, 3]);
});
