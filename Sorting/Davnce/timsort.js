/**
 * TIMSORT (Simplified Implementation)
 * -----------------------------------
 * Key idea:
 *  - Real-world data is often partially sorted.
 *  - If subarrays ("runs") are already sorted, use them.
 *  - Small runs → use insertion sort
 *  - Large runs → use merge sort
 *
 * Strengths:
 *  - Stable
 *  - Extremely fast in practice
 *  - Best modern "general-purpose" sorting
 */

function timSort(arr) {
  const RUN = 32; // Small chunks sorted via Insertion Sort

  // Step 1: Sort small blocks using Insertion Sort
  for (let i = 0; i < arr.length; i += RUN) {
    insertionSort(arr, i, Math.min(i + RUN - 1, arr.length - 1));
  }

  // Step 2: Merge blocks of size RUN, 2*RUN, 4*RUN...
  for (let size = RUN; size < arr.length; size *= 2) {
    for (let left = 0; left < arr.length; left += 2 * size) {
      const mid = left + size - 1;
      const right = Math.min(left + 2 * size - 1, arr.length - 1);

      if (mid < right) {
        merge(arr, left, mid, right);
      }
    }
  }

  return arr;
}

// Insertion Sort for small runs
function insertionSort(arr, left, right) {
  for (let i = left + 1; i <= right; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= left && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
}

// Merge for Timsort
function merge(arr, left, mid, right) {
  let leftPart = arr.slice(left, mid + 1);
  let rightPart = arr.slice(mid + 1, right + 1);

  let i = 0,
    j = 0,
    k = left;

  while (i < leftPart.length && j < rightPart.length) {
    if (leftPart[i] <= rightPart[j]) arr[k++] = leftPart[i++];
    else arr[k++] = rightPart[j++];
  }

  while (i < leftPart.length) arr[k++] = leftPart[i++];
  while (j < rightPart.length) arr[k++] = rightPart[j++];
}

console.log("Timsort:", timSort([5, 1, 4, 2, 8, 3]));
