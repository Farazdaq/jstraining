// Exponential Notation in JavaScript
// Format: numberEpower
// Where: 'number' is multiplied by 10 raised to the 'power'

// 1. Large Numbers using Exponential Notation
let billion = 1e9;        // 1 × 10^9 = 1,000,000,000
let trillion = 1e12;      // 1 × 10^12 = 1,000,000,000,000
console.log("One billion:", billion);
console.log("One trillion:", trillion);

// 2. Small Numbers using Exponential Notation
let microscopic = 1e-6;   // 1 × 10^-6 = 0.000001
let nanoscopic = 1e-9;    // 1 × 10^-9 = 0.000000001
console.log("Microscopic:", microscopic);
console.log("Nanoscopic:", nanoscopic);

// 3. Real-world Examples
// Speed of light (meters per second)
let speedOfLight = 3e8;   // 3 × 10^8 = 300,000,000
console.log("Speed of light (m/s):", speedOfLight);

// Size of a virus (in meters)
let virusSize = 1e-7;     // 1 × 10^-7 = 0.0000001
console.log("Typical virus size (m):", virusSize);

// 4. Converting Numbers to Exponential Notation
let regularNumber = 123456789;
let exponentialForm = regularNumber.toExponential();  // 1.23456789e+8
console.log("Regular number:", regularNumber);
console.log("In exponential form:", exponentialForm);

// 5. Controlling Decimal Places in Exponential Notation
let pi = 3.14159;
console.log("Pi with 2 decimal places:", pi.toExponential(2));  // 3.14e+0
console.log("Pi with 4 decimal places:", pi.toExponential(4));  // 3.1416e+0

// 6. Scientific Calculations
// Planck's constant (in joule-seconds)
let plancksConstant = 6.62607015e-34;
// Avogadro's number (particles per mole)
let avogadroNumber = 6.02214076e23;

console.log("Planck's constant:", plancksConstant);
console.log("Avogadro's number:", avogadroNumber);

// 7. Comparing Regular and Exponential Notation
let largeNum = 5000000000;        // Regular notation
let sameNumExp = 5e9;             // Exponential notation
console.log("Are they equal?", largeNum === sameNumExp);  // true

// 8. Mathematical Operations with Exponential Numbers
let calc1 = 2e3 * 5e2;    // 2000 * 500 = 1,000,000
let calc2 = 1e6 / 1e3;    // 1,000,000 / 1000 = 1000
console.log("Multiplication result:", calc1);
console.log("Division result:", calc2);

// 9. Common Pitfalls and Edge Cases
let veryLarge = 1e308;    // Largest possible number in JavaScript
let tooLarge = 1e309;     // Results in Infinity
console.log("Very large number:", veryLarge);
console.log("Too large (Infinity):", tooLarge);

// 10. Practical Applications
// File sizes in bytes
let oneKB = 1e3;          // 1 thousand bytes
let oneMB = 1e6;          // 1 million bytes
let oneGB = 1e9;          // 1 billion bytes
console.log("1 KB in bytes:", oneKB);
console.log("1 MB in bytes:", oneMB);
console.log("1 GB in bytes:", oneGB);
