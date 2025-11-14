/**
 * Parallel Merge Sort (Simulation)
 * --------------------------------
 * Real parallelism requires Web Workers or Node worker threads.
 * Here we simulate splitting work across "virtual threads".
 */

function parallelMergeSort(arr) {
  if (arr.length <= 1) return arr;

  // Simulate 2 CPU cores
  const mid = arr.length / 2;

  const left = arr.slice(0, mid);
  const right = arr.slice(mid);

  // Simulated async (would be workers in real system)
  return mergeArrays(parallelMergeSort(left), parallelMergeSort(right));
}

console.log("Parallel Merge Sort:", parallelMergeSort([6, 3, 2, 7, 1, 9]));
