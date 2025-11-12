/**
 * Merge Sort Algorithm
 * ---------------------
 * Divide-and-conquer approach:
 * 1. Divide the array into two halves.
 * 2. Recursively sort each half.
 * 3. Merge the two sorted halves into one sorted array.
 *
 * Time Complexity: O(n log n) always
 * Space Complexity: O(n) (needs temp array for merging)
 * Stable: Yes
 *
 * Use Cases:
 *   - Large datasets
 *   - External sorting (e.g., huge files)
 *   - When stability is required
 */
function mergeSort(arr) {
  
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid);
  return merge(mergeSort(left), mergeSort(right));

}

function merge(left, right) {
  let result = [],
    i = 0,
    j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}

console.log(mergeSort([4, 5, 78, 0, 6, 5, 9, 20]));
