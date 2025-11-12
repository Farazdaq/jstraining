/**
 * LINEAR SEARCH
 * --------------
 * Scans each element until it finds the target.
 *
 * Time Complexity:
 *   Best: O(1)   (first element)
 *   Worst: O(n)  (last element or not found)
 * Space Complexity: O(1)
 * Use Case:
 *   - Small or unsorted arrays
 *   - Quick and simple checks
 */
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    // Compare each element to target
    if (arr[i] === target) return i; // Found, return index
  }
  return -1; // Not found
}
