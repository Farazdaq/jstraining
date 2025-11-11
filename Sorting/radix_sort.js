/**
 * Radix Sort Algorithm
 * -------------------
 * Non-comparison integer sort by digit:
 * 1. Start from least significant digit (LSD).
 * 2. Use a stable counting sort for each digit.
 * 3. Repeat for all digits until the most significant digit.
 *
 * Time Complexity: O(n * k) where k = number of digits
 * Space Complexity: O(n + k)
 * Stable: Yes
 *
 * Use Cases:
 *   - Large integers
 *   - Sorting fixed-width numbers or strings (e.g., zip codes)
 *   - When non-comparison sort is needed for speed
 */
function radixSort(arr) {
  const max = Math.max(...arr);
  let exp = 1;

  while (Math.floor(max / exp) > 0) {
    arr = countingSortByDigit(arr, exp);
    exp *= 10;
  }

  return arr;
}

function countingSortByDigit(arr, exp) {
  const n = arr.length;
  const output = Array(n).fill(0);
  const count = Array(10).fill(0);

  for (let i = 0; i < n; i++) count[Math.floor(arr[i] / exp) % 10]++;

  for (let i = 1; i < 10; i++) count[i] += count[i - 1];

  for (let i = n - 1; i >= 0; i--) {
    const digit = Math.floor(arr[i] / exp) % 10;
    output[count[digit] - 1] = arr[i];
    count[digit]--;
  }

  return output;
}
