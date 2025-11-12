/**
 * INTERPOLATION SEARCH
 * ---------------------
 * Improves Binary Search when data is uniformly distributed.
 * Estimates the position of target based on its value.
 *
 * Time Complexity:
 *   Best: O(1)
 *   Average: O(log log n)
 *   Worst: O(n)  (for non-uniform data)
 * Space Complexity: O(1)
 * Use Case:
 *   - Sorted & evenly spaced data (like numbers)
 */
function interpolationSearch(arr, target) {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    // Estimate position using linear interpolation
    const pos = low + Math.floor(
      ((target - arr[low]) * (high - low)) / (arr[high] - arr[low])
    );

    if (arr[pos] === target) return pos;
    if (arr[pos] < target) low = pos + 1;
    else high = pos - 1;
  }

  return -1;
}
