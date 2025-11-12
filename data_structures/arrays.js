/**
 * Arrays
 * -------
 * Sequential collection of elements.
 * Access is O(1), insertion/deletion (middle) is O(n).
 * Great for random access, but costly to modify in the middle.
 */

let arr = [10, 20, 30, 40];

// Access
console.log(arr[2]); // 30

// Insert
arr.push(50); // Add at end (O(1))
arr.unshift(5); // Add at start (O(n))

// Delete
arr.pop(); // Remove last element (O(1))
arr.splice(1, 1); // Remove from middle (O(n))

// Traverse
for (let value of arr) console.log(value);
