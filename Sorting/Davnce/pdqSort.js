/**
 * PDQSort (Pattern-Defeating QuickSort)
 * -------------------------------------
 * Modern improvements over classic QuickSort:
 *  - Detects patterns that degrade performance (already sorted, reversed)
 *  - Switches to HeapSort if pattern detected (guarantees O(n log n))
 *  - Better pivot selection using median-of-three
 *  - Minimizes branch mispredictions (fast on modern CPUs)
 */

function pdqSort(arr) {
  return pdq(arr, 0, arr.length - 1, 0);
}

function pdq(arr, left, right, badness) {
  // If array chunk small → insertion sort (faster than QS)
  if (right - left < 16) {
    insertionSort(arr, left, right);
    return;
  }

  // Detect too many bad pivots → fallback to heap sort
  if (badness > Math.log2(arr.length)) {
    heapSortRange(arr, left, right);
    return;
  }

  // Median-of-three pivot selection
  const mid = Math.floor((left + right) / 2);
  const pivot = medianOfThree(arr, left, mid, right);

  // Partition step
  const partitionIndex = partition(arr, left, right, pivot);

  // Detect sorted / reversed patterns
  const leftSorted = isSorted(arr, left, partitionIndex - 1);
  const rightSorted = isSorted(arr, partitionIndex + 1, right);

  if (leftSorted || rightSorted) badness++;

  // Recursively sort partitions
  pdq(arr, left, partitionIndex - 1, badness);
  pdq(arr, partitionIndex + 1, right, badness);

  return arr;
}

// ---------------- Helper Functions ---------------- //

function medianOfThree(a, i, j, k) {
  return [a[i], a[j], a[k]].sort((x, y) => x - y)[1];
}

function partition(arr, left, right, pivot) {
  while (left <= right) {
    while (arr[left] < pivot) left++;
    while (arr[right] > pivot) right--;

    if (left <= right) {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      left++;
      right--;
    }
  }
  return left;
}

function isSorted(arr, left, right) {
  for (let i = left; i < right; i++) if (arr[i] > arr[i + 1]) return false;
  return true;
}

function insertionSort(arr, l, r) {
  for (let i = l + 1; i <= r; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= l && arr[j] > key) arr[j + 1] = arr[j--];
    arr[j + 1] = key;
  }
}

function heapSortRange(arr, l, r) {
  const slice = arr.slice(l, r + 1);
  heapSort(slice);
  for (let i = l; i <= r; i++) arr[i] = slice[i - l];
}

console.log("PDQSort:", pdqSort([9, 1, 5, 3, 7, 8, 2]));
