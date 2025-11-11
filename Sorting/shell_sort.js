/**
 * Shell Sort Algorithm
 * --------------------
 * Shell Sort is an optimized version of Insertion Sort that allows
 * the exchange of items that are far apart.
 *
 * Steps:
 * 1. Start with a large gap (usually n/2) between elements to compare.
 * 2. Perform a gapped insertion sort for this gap.
 * 3. Reduce the gap (commonly by half) and repeat step 2.
 * 4. Continue until gap = 1 (final insertion sort).
 *
 * Time Complexity:
 *   Best: O(n log n)
 *   Average: O(n^1.25) ~ depends on gap sequence
 *   Worst: O(n^2)
 * Space Complexity: O(1) (in-place)
 * Stable: No
 *
 * Use Cases:
 *   - Medium-sized arrays
 *   - When insertion sort is too slow due to large inversions
 *   - Simple and efficient in-place sort for general-purpose use
 */
function shellSort(arr, ascending = true) {
  let n = arr.length;

  // Start with a big gap, then reduce the gap
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    // Do a gapped insertion sort for this gap size
    for (let i = gap; i < n; i++) {
      let temp = arr[i];
      let j = i;

      // Shift earlier gap-sorted elements up until the correct location is found
      while (
        j >= gap &&
        ((ascending && arr[j - gap] > temp) ||
          (!ascending && arr[j - gap] < temp))
      ) {
        arr[j] = arr[j - gap];
        j -= gap;
      }

      // Put temp (the original arr[i]) in its correct location
      arr[j] = temp;
    }
  }

  return arr;
}

// Example usage:
console.log(
  "Ascending:",
  shellSort([5, 784, 4, 4, 2, 1, 457, 547, 2, 3, 5, 8, 64])
);
console.log(
  "Descending:",
  shellSort([5, 784, 4, 4, 2, 1, 457, 547, 2, 3, 5, 8, 64], false)
);
