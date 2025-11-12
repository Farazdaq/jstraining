function bubbleSort(arr) {
  // Get the length of the array
  let n = arr.length - 1;

  // Variable to track if any swaps happened in a pass
  let swapped;

  // Outer loop: we perform n-1 passes over the array
  // After each pass, the largest element "bubbles" to the end
  for (let i = 0; i < n - 1; i++) {
    swapped = false; // Reset swap flag at the start of each pass

    // Inner loop: compare adjacent elements
    // We don't need to go all the way to the end because the last i elements are already sorted
    for (let j = 0; j < n - i; j++) {
      // Compare current element with the next element
      if (arr[j] > arr[j + 1]) {
        // If current element is greater, swap them
        // This moves the larger element one step toward the end
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        // Mark that we swapped at least once this pass
        swapped = true;
      }
    }

    // Optimization: if no swaps happened in this pass, the array is already sorted
    // We can break early to save unnecessary passes
    if (!swapped) break;
  }

  // Return the sorted array
  return arr;
}

// Example usage:
console.log(bubbleSort([5, 1, 4, 2, 8]));
// Output: [1, 2, 4, 5, 8]
