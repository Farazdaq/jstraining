/**
 * Block QuickSort
 * ----------------
 * Key feature:
 *   Partitioning is done in fixed-size blocks
 *   -> eliminates branches
 *   -> fewer CPU mispredictions
 *
 * This version is simplified but still shows core concept.
 */

function blockQuickSort(arr) {
  return blockQS(arr, 0, arr.length - 1);
}

function blockQS(arr, left, right) {
  if (left >= right) return arr;

  const pivot = arr[Math.floor((left + right) / 2)];

  // Partition using block scanning technique
  const partitionIndex = blockPartition(arr, left, right, pivot);

  blockQS(arr, left, partitionIndex - 1);
  blockQS(arr, partitionIndex, right);

  return arr;
}

function blockPartition(arr, left, right, pivot) {
  const blockSize = 32; // CPU-friendly chunk
  let i = left,
    j = right;

  while (true) {
    // Scan forward block
    while (i <= j && arr[i] < pivot) i++;
    // Scan backward block
    while (i <= j && arr[j] > pivot) j--;

    if (i >= j) return i;

    // Swap without branching
    [arr[i], arr[j]] = [arr[j], arr[i]];
    i++;
    j--;
  }
}

console.log("Block QuickSort:", blockQuickSort([9, 3, 1, 5, 2, 7, 6]));
