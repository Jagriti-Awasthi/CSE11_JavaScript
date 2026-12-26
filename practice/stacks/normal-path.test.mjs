import test from 'node:test';
import assert from 'node:assert/strict';

// Normalise absolute paths without accessing the filesystem
export function normalPath(path) {
  const stack = [];
  for (const part of path.split('/')) {
    if (part === '..') stack.pop();
    else if (part && part !== '.') stack.push(part);
  }
  return '/' + stack.join('/');
}

test('Normalise absolute paths without accessing the filesystem', () => {
  assert.deepEqual(normalPath('/a/./b/../c//'), '/a/c');
  assert.deepEqual(normalPath('/../../'), '/');
});
