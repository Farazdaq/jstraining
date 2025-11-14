/**
 * HYBRID QUICKSORT (like V8 — used in Node.js / Express)
 * -------------------------------------------------------
 * Mechanisms:
 *  - If array < 10 elements → use insertion sort (faster)
 *  - Otherwise:
 *      1. Choose pivot smartly (middle element)
 *      2. Partition array around pivot
 *      3. Recursively sort halves
 */

function hybridQuickSort(arr) {
  if (arr.length <= 10) return insertionSortSimple(arr);

  const pivot = arr[Math.floor(arr.length / 2)];
  const left = [],
    right = [];

  for (let i = 0; i < arr.length; i++) {
    if (i === Math.floor(arr.length / 2)) continue;
    arr[i] < pivot ? left.push(arr[i]) : right.push(arr[i]);
  }

  return [...hybridQuickSort(left), pivot, ...hybridQuickSort(right)];
}

// Simple insertion sort for small inputs
function insertionSortSimple(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i],
      j = i - 1;

    while (j >= 0 && arr[j] > key) arr[j + 1] = arr[j--];
    arr[j + 1] = key;
  }
  return arr;
}

console.log("Hybrid QuickSort:", hybridQuickSort([9, 2, 5, 1, 7, 4]));
