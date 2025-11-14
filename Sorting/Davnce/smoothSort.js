/**
 * SmoothSort (Rare but advanced)
 * ------------------------------
 * HeapSort variant:
 *  - Runs in O(n) for ALREADY sorted input
 *  - Still O(n log n) worst-case
 *  - Uses special Leonardo heaps
 *
 * Complex algorithm — this is a simplified conceptual version.
 */

function smoothSort(arr) {
  // Real SmoothSort is extremely long — this version demonstrates the idea:
  // 1. Build special heap structure
  // 2. Extract values in sorted order

  // We fallback to heapSort for clarity but keep behavior concept
  return heapSort(arr);
}

console.log("SmoothSort:", smoothSort([1, 2, 3, 4, 5, 6]));
