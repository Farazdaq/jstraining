// Conditional Statements in JavaScript
// This file contains simple examples of conditional statements and small "interview tricks"
// comments that explain why certain patterns are useful in tests or interviews.

// 1) if statement
function checkPositive(n) {
  if (n > 0) {
    return "positive";
  }
  // implicitly returns undefined if not positive
}

console.log("checkPositive(5):", checkPositive(5)); // "positive"
console.log("checkPositive(-1):", checkPositive(-1)); // undefined

// Interview tip: avoid relying on implicit undefined returns — be explicit for readability.

// 2) if-else
function parity(n) {
  if (n % 2 === 0) {
    return "even";
  } else {
    return "odd";
  }
}

console.log("parity(4):", parity(4)); // "even"
console.log("parity(7):", parity(7)); // "odd"

// Interview trick: Using === avoids type coercion bugs — mention it if asked.

// 3) else-if ladder
function grade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

console.log("grade(85):", grade(85)); // "B"

// Interview tip: order matters. Check highest conditions first to avoid logical bugs.

// 4) Ternary operator (short conditional)
function absoluteVal(n) {
  return n >= 0 ? n : -n;
}

console.log("absoluteVal(-5):", absoluteVal(-5)); // 5

// Trick: Ternary is concise; preferred for simple expressions. For complex logic prefer if/else.

// 5) Short-circuit evaluation with || and &&
function greet(name) {
  // Provide a default value using ||
  const realName = name || "Guest"; // if name is falsy ("", null, undefined, 0) -> "Guest"
  return `Hello, ${realName}`;
}

console.log(greet("Alice")); // "Hello, Alice"
console.log(greet("")); // "Hello, Guest"

// Note: With modern JS prefer nullish coalescing (??) when you want to treat only null/undefined as default triggers.
function greetSafe(name) {
  const realName = name ?? "Guest"; // treats '' and 0 as valid values
  return `Hi, ${realName}`;
}

console.log(greetSafe("")); // "Hi, " (empty string preserved)
console.log(greetSafe(null)); // "Hi, Guest"

// 6) switch statement
function dayName(n) {
  switch (n) {
    case 0:
      return "Sunday";
    case 1:
      return "Monday";
    case 2:
      return "Tuesday";
    case 3:
      return "Wednesday";
    case 4:
      return "Thursday";
    case 5:
      return "Friday";
    case 6:
      return "Saturday";
    default:
      return "Invalid";
  }
}

function f1(n) {
  switch (n) {
    case 1:
      return "1";
    case 2:
      return "2";
    case 3:
      return "3";
    case 4:
      return "5";
    case 5:
      return "5";
    case 6:
      return "6";
  }
}

console.log("dayName(3):", dayName(3)); // "Wednesday"

// Interview tip: switch is good when you have many discrete branches; remember to return or break to avoid fall-through.

// 7) short/clever interview trick: use object map for cleaner multi-branch logic
const operations = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
  mul: (a, b) => a * b,
  div: (a, b) => (b === 0 ? NaN : a / b),
};

function calculate(op, a, b) {
  const fn = operations[op];
  // Interview explanation: using a map avoids long if/switch and is extensible.
  if (typeof fn !== "function") return null; // invalid operation
  return fn(a, b);
}

console.log("calculate('mul', 3, 4):", calculate("mul", 3, 4)); // 12
console.log("calculate('div', 1, 0):", calculate("div", 1, 0)); // NaN

// 8) Defensive programming: validate input early (guard clauses)
function safeDivide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") return null; // guard
  if (b === 0) return null; // guard
  return a / b;
}

console.log("safeDivide(10,2):", safeDivide(10, 2)); // 5
console.log("safeDivide(10,0):", safeDivide(10, 0)); // null

/* Summary of interview talking points:
 - Prefer === over == to avoid coercion mistakes.
 - Use const/let and avoid var; show awareness of scoping.
 - Mention ternary for concise returns and switch/object maps for many branches.
 - Demonstrate guard clauses for clearer early exits.
 - Note nullish coalescing (??) vs || when discussing defaults.
*/

// To test: run `node conditional_statements.js` and observe the console outputs shown in comments above.
