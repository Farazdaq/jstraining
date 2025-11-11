/**
 * Heap Sort Algorithm
 * -------------------
 * Uses a heap data structure (max heap):
 * 1. Build a max heap from the array.
 * 2. Swap the root (max) with the last element.
 * 3. Reduce heap size and heapify the root.
 * 4. Repeat until the array is sorted.
 *
 * Time Complexity: O(n log n) always
 * Space Complexity: O(1) (in-place)
 * Stable: No
 *
 * Use Cases:
 *   - Sorting large arrays in-place
 *   - When memory efficiency is important
 *   - Applications using priority queues
 */
function heapSort(arr) {
  let n = arr.length;

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(arr, n, i);

  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }

  return arr;
}

function heapify(arr, n, i) {
  let largest = i,
    left = 2 * i + 1,
    right = 2 * i + 2;

  if (left < n && arr[left] > arr[largest]) largest = left;
  if (right < n && arr[right] > arr[largest]) largest = right;

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}
