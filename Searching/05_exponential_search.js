/**
 * EXPONENTIAL SEARCH
 * -------------------
 * Finds the range where the target may exist, then applies Binary Search.
 *
 * Time Complexity:
 *   O(log n)
 * Space Complexity: O(1)
 * Use Case:
 *   - Infinite or unknown-size sorted lists
 */
function exponentialSearch(arr, target) {
  if (arr[0] === target) return 0;

  let i = 1;
  // Find range where target may lie
  while (i < arr.length && arr[i] <= target) i *= 2;

  // Binary search in found range
  return binarySearch(arr.slice(i / 2, Math.min(i, arr.length)), target);
}
