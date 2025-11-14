/**
 * Counting Sort Algorithm
 * -----------------------
 * Non-comparison sort for integers:
 * 1. Count occurrences of each number in a count array.
 * 2. Reconstruct sorted array using counts.
 *
 * Time Complexity: O(n + k) where k = range of numbers
 * Space Complexity: O(k)
 * Stable: Yes
 *
 * Use Cases:
 *   - Integers with small range
 *   - Extremely fast for bounded numbers
 *   - Sorting things like grades, ages, or small keys
 */
function countingSort(arr) {
  const max = Math.max(...arr);
  const min = Math.min(...arr);
  const count = Array(max - min + 1).fill(0);

  arr.forEach((num) => count[num - min]++);

  let sortedArr = [];
  count.forEach((c, i) => {
    for (let j = 0; j < c; j++) sortedArr.push(i + min);
  });

  return sortedArr;
}

console.log(countingSort([9, 4, 3, 0, 1]));
