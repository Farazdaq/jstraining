/**
 * IntroSort (QuickSort + HeapSort fallback)
 * -----------------------------------------
 * Logic:
 *  1. Start with QuickSort (fast average case)
 *  2. If recursion depth too deep → switch to HeapSort
 *     (prevents O(n²) worst-case)
 */

function introSort(arr) {
  const depthLimit = 2 * Math.floor(Math.log2(arr.length));
  intro(arr, 0, arr.length - 1, depthLimit);
  return arr;
}

function intro(arr, left, right, depth) {
  if (right - left < 16) {
    insertionSort(arr, left, right);
    return;
  }

  if (depth === 0) {
    heapSortRange(arr, left, right);
    return;
  }

  const pivot = arr[Math.floor((left + right) / 2)];
  const mid = partition(arr, left, right, pivot);

  intro(arr, left, mid - 1, depth - 1);
  intro(arr, mid + 1, right, depth - 1);
}

console.log("IntroSort:", introSort([8, 5, 2, 9, 1, 6, 3]));
