/**
 * JUMP SEARCH
 * -------------
 * Works on sorted arrays.
 * 1. Jump ahead by √n steps.
 * 2. When target is greater than current block, jump again.
 * 3. Once passed, do a linear search in the last block.
 *
 * Time Complexity:
 *   Best: O(1)
 *   Average/Worst: O(√n)
 * Space Complexity: O(1)
 * Use Case:
 *   - Sorted data where binary search overhead is not desired
 */
function jumpSearch(arr, target) {
  const n = arr.length;
  let step = Math.floor(Math.sqrt(n));
  let prev = 0;

  // Jump until arr[step] is greater or equal to target
  while (arr[Math.min(step, n) - 1] < target) {
    prev = step;
    step += Math.floor(Math.sqrt(n));
    if (prev >= n) return -1; // Out of bounds
  }

  // Linear search within the found block
  while (arr[prev] < target) {
    prev++;
    if (prev === Math.min(step, n)) return -1;
  }

  return arr[prev] === target ? prev : -1;
}
