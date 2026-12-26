# JavaScript algorithm practice

Try an exercise by reading the function signature and examples, writing your own solution, and running the tests. Each file contains one reference implementation and its checks.

Start with [two sum](arrays/two-sum.test.mjs), then try [prefix sums](arrays/count-ranges.test.mjs) and [sliding windows](strings/unique-length.test.mjs).

## Input conventions

- Trees use `[value, left, right]` with omitted or null children. A leaf can be written as `[7]`.
- Linked lists use `[value, next]` with a null tail. For example, `[1, [2, null]]` represents two nodes.
- Use rectangular matrices, finite numbers and small safe integers for counts and indices. Bit operations use JavaScript's 32-bit integer conversion.
- For dynamic programming, use nonnegative integer sizes and positive integer coin denominations. String distances and subsequence lengths in this section count UTF-16 code units.
- Recursive examples are designed for small practice inputs. Large inputs may exceed the call stack or numeric precision.

## Run from the repository root

Use Node.js 22 or later. No packages are required.

```sh
node --test "practice/**/*.test.mjs"
node --test practice/arrays/two-sum.test.mjs
```

## Topics

- [Arrays](#arrays) (5)
- [Search](#search) (10)
- [Strings](#strings) (10)
- [Trees](#trees) (12)
- [Matrices](#matrices) (12)
- [Bits](#bits) (10)
- [Stacks](#stacks) (10)
- [Sorting](#sorting) (10)
- [Dynamic](#dynamic) (10)
- [Lists](#lists) (9)

### Arrays

- [Find two distinct indices that sum to a target](arrays/two-sum.test.mjs)
- [Compute the maximum nonempty subarray sum](arrays/max-subarray.test.mjs)
- [Rotate an array right by a signed integer distance](arrays/rotate-right.test.mjs)
- [Calculate products excluding each position without division](arrays/except-self.test.mjs)
- [Count contiguous ranges with a given sum](arrays/count-ranges.test.mjs)

### Search

- [Locate the first matching index in sorted data](search/first-match.test.mjs)
- [Find a peak with no larger neighbour](search/peak-index.test.mjs)
- [Find the minimum in a rotated sorted array with repeats](search/rotated-min.test.mjs)
- [Search a row and column sorted rectangle](search/matrix-has.test.mjs)
- [Compute floor square roots with integer binary search](search/integer-root.test.mjs)
- [Find the first missing positive in linear time](search/missing-positive.test.mjs)
- [Detect the longest consecutive integer run](search/longest-run.test.mjs)
- [Locate the first balanced prefix and suffix pivot](search/pivot-index.test.mjs)
- [Select and verify a strict majority by cancellation](search/majority.test.mjs)
- [Return the kth missing positive in a strictly increasing positive list](search/kth-missing.test.mjs)

### Strings

- [Group anagrams by sorted code points](strings/group-anagrams.test.mjs)
- [Find the first unique character](strings/first-unique.test.mjs)
- [Measure the longest substring without repeated characters](strings/unique-length.test.mjs)
- [Check a palindrome ignoring case and punctuation](strings/is-palindrome.test.mjs)
- [Extract the longest common prefix](strings/common-prefix.test.mjs)
- [Encode consecutive characters as runs](strings/encode-runs.test.mjs)
- [Check whether a string is a subsequence](strings/is-subsequence.test.mjs)
- [Test for a cyclic string rotation](strings/is-rotation.test.mjs)
- [Expand around centres to find the longest palindrome](strings/longest-palindrome.test.mjs)
- [Verify one-to-one character substitutions](strings/is-isomorphic.test.mjs)

### Trees

- [Implement preorder traversal of nested binary trees](trees/preorder.test.mjs)
- [Implement inorder traversal of nested binary trees](trees/inorder.test.mjs)
- [Implement postorder traversal of nested binary trees](trees/postorder.test.mjs)
- [Count all nodes in nested binary trees](trees/node-count.test.mjs)
- [Count leaves in nested binary trees](trees/leaves.test.mjs)
- [Measure height in edges in nested binary trees](trees/height.test.mjs)
- [Sum node values in nested binary trees](trees/tree-sum.test.mjs)
- [Count nodes with exactly one child in nested binary trees](trees/unary-nodes.test.mjs)
- [Check the full binary tree property in nested binary trees](trees/is-full.test.mjs)
- [Mirror a tree with explicit null children in nested binary trees](trees/mirror.test.mjs)
- [Find the smallest node value in nested binary trees](trees/tree-min.test.mjs)
- [Find the maximum root-to-leaf sum in nested binary trees](trees/best-path.test.mjs)

### Matrices

- [Transpose a rectangular matrix](matrices/transpose.test.mjs)
- [Rotate a matrix clockwise by ninety degrees](matrices/rotate-matrix.test.mjs)
- [Multiply compatible rectangular matrices](matrices/multiply.test.mjs)
- [Check symmetry across the main diagonal](matrices/symmetric.test.mjs)
- [Sum both diagonals of a square without repeating the centre](matrices/diagonal-sum.test.mjs)
- [Test whether every descending diagonal is constant](matrices/toeplitz.test.mjs)
- [Clear rows and columns containing an original zero](matrices/zero-lines.test.mjs)
- [List nonzero entries as sparse coordinate triples](matrices/sparse.test.mjs)
- [Reshape a rectangular matrix in row-major order](matrices/reshape.test.mjs)
- [Build a padded two-dimensional prefix sum table](matrices/prefix-table.test.mjs)
- [Traverse a rectangle in clockwise spiral order](matrices/spiral.test.mjs)
- [Count live neighbours in a binary grid](matrices/neighbours.test.mjs)

### Bits

- [Count set bits in a 32-bit word](bits/popcount.test.mjs)
- [Measure Hamming distance between two 32-bit words](bits/hamming.test.mjs)
- [Reverse all bits of an unsigned word](bits/reverse-bits.test.mjs)
- [Recognise powers of two in the unsigned 32-bit range](bits/power-of-two.test.mjs)
- [Extract a bit field by offset and width](bits/bit-field.test.mjs)
- [Rotate an unsigned word left with wraparound](bits/rotate-bits.test.mjs)
- [Find the unpaired signed integer among pairs](bits/unpaired.test.mjs)
- [Generate reflected Gray codes up to sixteen bits](bits/gray-codes.test.mjs)
- [Swap adjacent bit pairs across a word](bits/swap-pairs.test.mjs)
- [Count trailing zero bits including the all-zero word](bits/trailing-zeros.test.mjs)

### Stacks

- [Validate nested brackets while ignoring ordinary text](stacks/balanced.test.mjs)
- [Find the next strictly greater value to the right](stacks/next-greater.test.mjs)
- [Compute stock spans including equal prices](stacks/stock-span.test.mjs)
- [Cancel adjacent identical characters repeatedly](stacks/cancel-pairs.test.mjs)
- [Normalise absolute paths without accessing the filesystem](stacks/normal-path.test.mjs)
- [Compare text after applying backspace markers](stacks/same-text.test.mjs)
- [Evaluate postfix addition subtraction and multiplication](stacks/postfix.test.mjs)
- [Check if a pop order can follow a given push order](stacks/valid-pops.test.mjs)
- [Find the largest rectangle in a nonnegative histogram](stacks/max-rectangle.test.mjs)
- [Remove k digits to minimise a decimal number](stacks/remove-digits.test.mjs)

### Sorting

- [Implement insertion sort on a copy of the input](sorting/insertion-sort.test.mjs)
- [Implement selection sort on a copy of the input](sorting/selection-sort.test.mjs)
- [Implement bubble sort on a copy of the input](sorting/bubble-sort.test.mjs)
- [Implement shell sort on a copy of the input](sorting/shell-sort.test.mjs)
- [Implement heap sort on a copy of the input](sorting/heap-sort.test.mjs)
- [Implement gnome sort on a copy of the input](sorting/gnome-sort.test.mjs)
- [Implement comb sort on a copy of the input](sorting/comb-sort.test.mjs)
- [Implement quick sort on a copy of the input](sorting/quick-sort.test.mjs)
- [Implement merge sort on a copy of the input](sorting/merge-sort.test.mjs)
- [Implement pancake sort on a copy of the input](sorting/pancake-sort.test.mjs)

### Dynamic

- [Count ways to climb stairs with one or two steps](dynamic/stairs.test.mjs)
- [Find the minimum number of positive coins for an amount](dynamic/min-coins.test.mjs)
- [Maximise the sum of nonadjacent elements](dynamic/non-adjacent.test.mjs)
- [Compute longest common subsequence length](dynamic/lcs.test.mjs)
- [Compute edit distance with a rolling row](dynamic/edit-distance.test.mjs)
- [Count right and down paths avoiding blocked cells](dynamic/grid-paths.test.mjs)
- [Decide whether a subset reaches a target sum](dynamic/subset-sum.test.mjs)
- [Segment text using dictionary words](dynamic/word-break.test.mjs)
- [Find longest strictly increasing subsequence length](dynamic/lis.test.mjs)
- [Solve zero-one knapsack for weight and value pairs](dynamic/knapsack.test.mjs)

### Lists

- [Reverse a linked list without changing the input](lists/reverse.test.mjs)
- [Find the second middle value using two pointers](lists/middle.test.mjs)
- [Read the kth value from the end in one pass](lists/from-end.test.mjs)
- [Merge two sorted linked lists](lists/merge-lists.test.mjs)
- [Collapse adjacent duplicate list nodes](lists/collapse.test.mjs)
- [Swap consecutive linked list nodes in pairs](lists/swap-nodes.test.mjs)
- [Insert a value into a sorted list](lists/insert-sorted.test.mjs)
- [Check a linked list for palindrome order](lists/palindrome-list.test.mjs)
- [Add linked decimal digits stored least significant first](lists/add-digits.test.mjs)
