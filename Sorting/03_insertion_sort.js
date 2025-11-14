/**
 * Insertion Sort Algorithm
 * ------------------------
 * Works like sorting playing cards in your hand:
 * 1. Start from the second element.
 * 2. Compare it with elements in the sorted portion on the left.
 * 3. Shift larger elements to the right to make space.
 * 4. Insert the current element at the correct position.
 *
 * Time Complexity:
 *   Best: O(n)   (already mostly sorted)
 *   Average/Worst: O(n^2)
 * Space Complexity: O(1)
 * Stable: Yes
 *
 * Use Cases:
 *   - Small arrays
 *   - Mostly sorted data
 *   - Simple implementation where stability matters
 */
function insertionSort(arr) {
  let n = arr.length;
  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}

console.log(insertionSort([4, 0, 45, 3]));
