/**
 * Quick Sort Algorithm
 * --------------------
 * Divide-and-conquer with pivot:
 * 1. Choose a pivot (commonly last element).
 * 2. Partition array into elements less than pivot and greater than pivot.
 * 3. Recursively sort the partitions and combine with pivot.
 *
 * Time Complexity:
 *   Average: O(n log n)
 *   Worst: O(n^2) (bad pivot choices)
 * Space Complexity: O(log n) (recursion)
 * Stable: No
 *
 * Use Cases:
 *   - In-memory large arrays
 *   - When average-case performance matters
 *   - Fast sorting where worst-case is unlikely
 */
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];
  const left = [],
    right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}
