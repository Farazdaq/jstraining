function selectionSort(arr) {
  let n = arr.length;

  // Outer loop: iterate through each element in the array
  for (let i = 0; i < n - 1; i++) {
    // Assume the current index i is the smallest
    let minIdx = i;

    // Inner loop: find the smallest element in the remaining unsorted part
    for (let j = i + 1; j < n; j++) {
      // If a smaller element is found, remember its index
      if (arr[j] < arr[minIdx]) minIdx = j;
    }

    // Swap the smallest element found with the current element at index i
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }

  return arr; // Return the sorted array
}

console.log(selectionSort([5, 784, 4, 4, 2, 1, 457, 547, 2, 3, 5, 8, 64]));
