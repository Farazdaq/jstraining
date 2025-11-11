// Problem 1: Write a function that reverses a string
// Example: "hello" -> "olleh"

function reversSting(text) {
  if (typeof text === typeof "string") {
    let newText = "";
    newText = text.split("").reverse().join("");
    return newText;
  } else {
    return "The input has to String";
  }
}

// Problem 2: Write a function that finds the largest number in an array
// Example: [1, 5, 2, 9, 3] -> 9

console.log(reversSting("My Name is Ahmed"));

function largestNumber(arr) {
  let swapped;
  do {
    swapped = false;
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] < arr[i + 1]) {
        // swap
        [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
        swapped = true;
      }
    }
  } while (swapped);
  return arr[0];
}

console.log(largestNumber([5, 3, 8, 4, 2])); // [2, 3, 4, 5, 8]

// Problem 3: Write a function that counts the number of vowels in a string
// Example: "hello world" -> 3

function countVowels(text) {
  const ARRVAULES = ["A", "E", "I", "O", "U"];
  let textArr = [];
  let vowlesCount = 0;

  textArr = text.split("");
  for (let i = 0; i <= textArr.length - 1; i++) {
    for (let j = 0; j <= ARRVAULES.length - 1; j++) {
      if (textArr[i].toUpperCase() === ARRVAULES[j]) {
        vowlesCount++;
      }
    }
  }
  return vowlesCount;
}

console.log(countVowels("Ahmed"));

// Problem 4: Write a function that checks if a number is even or odd
// Example: 4 -> "even", 7 -> "odd"

// Problem 5: Write a function that capitalizes the first letter of each word
// Example: "hello world" -> "Hello World"

function firstUpperCase(text) {
  return typeof text === typeof "string" &&
    text.charAt(0) === text.charAt(0).toLowerCase()
    ? text.charAt(0).toUpperCase() + text.slice(1)
    : "not string or the first letter is in upper cas";
}

console.log(firstUpperCase("Farazdaq"));

// Test cases
