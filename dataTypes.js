// JavaScript Data Types
// There are 8 basic data types in JavaScript:
// 1. Number   2. String   3. Boolean   4. Undefined   
// 5. Null     6. Object   7. Symbol    8. BigInt

// =============== 1. NUMBER ===============
// JavaScript has only one number type for both integers and floating-point numbers
let integer = 42;
let float = 3.14;
let negative = -17;
let infinity = Infinity;  // Represents mathematical infinity
let notANumber = NaN;    // Represents a computational error


let intager

console.log("Number examples:");
console.log(typeof integer);     // "number"
console.log(typeof float);       // "number"
console.log(15 / 0);            // Infinity
console.log("text" / 2);        // NaN

// =============== 2. STRING ===============
// Strings are used to store and manipulate text
let singleQuotes = 'Hello';
let doubleQuotes = "World";
let backticks = `Hello ${singleQuotes}`; // Template literal with variable interpolation

console.log("String examples:");
console.log(typeof singleQuotes);        // "string"
console.log(`2 + 2 = ${2 + 2}`);        // "2 + 2 = 4"
console.log('First line\nSecond line');  // String with new line

// =============== 3. BOOLEAN ===============
// Boolean type has only two values: true and false
let isTrue = true;
let isFalse = false;
let greaterThan = 5 > 3;    // true
let lessThan = 10 < 5;      // false

console.log("Boolean examples:");
console.log(typeof isTrue);  // "boolean"
console.log(!isTrue);        // false (logical NOT)
console.log(isTrue && isFalse); // false (logical AND)
console.log(isTrue || isFalse); // true (logical OR)

// =============== 4. UNDEFINED ===============
// Represents a variable that has been declared but not assigned a value
let undefinedVariable;
let array = [1, 2, 3];
let undefinedElement = array[5]; // Accessing non-existent array element

console.log("Undefined examples:");
console.log(typeof undefinedVariable);    // "undefined"
console.log(undefinedElement);            // undefined

// =============== 5. NULL ===============
// Represents "nothing", "empty" or "value unknown"
let nullValue = null;
let emptyValue = null;

console.log("Null examples:");
console.log(typeof nullValue);    // "object" (this is a known JavaScript quirk)
console.log(nullValue === null);  // true

// =============== 6. OBJECT ===============
// Used to store collections of data and more complex entities
let person = {
    name: "John",
    age: 30,
    isStudent: false
};

let array2 = [1, "text", true];  // Arrays are also objects

console.log("Object examples:");
console.log(typeof person);       // "object"
console.log(typeof array2);       // "object"
console.log(person.name);         // "John"
console.log(array2[1]);          // "text"

// =============== 7. SYMBOL ===============
// Used to create unique identifiers for objects
let symbol1 = Symbol("id");
let symbol2 = Symbol("id");

console.log("Symbol examples:");
console.log(typeof symbol1);      // "symbol"
console.log(symbol1 === symbol2); // false (symbols are always unique)

// =============== 8. BIGINT ===============
// Used for integers of arbitrary length
let bigInt = 1234567890123456789012345n; // 'n' at the end creates a BigInt
let anotherBigInt = BigInt("987654321987654321");

console.log("BigInt examples:");
console.log(typeof bigInt);       // "bigint"
console.log(bigInt + 1n);        // 1234567890123456789012346n

// =============== TYPE CONVERSION ===============
// Examples of type conversion
console.log("Type conversion examples:");
console.log(String(123));         // "123"
console.log(Number("123"));       // 123
console.log(Boolean(1));          // true
console.log(Boolean(""));         // false
console.log(Number("text"));      // NaN

// =============== TYPE CHECKING ===============
// Different ways to check types
console.log("Type checking examples:");
console.log(typeof "text");       // "string"
console.log(Array.isArray([1,2])); // true
console.log(null === undefined);   // false
console.log(null == undefined);    // true

// =============== SPECIAL CASES ===============
console.log("Special cases:");
console.log(typeof NaN);          // "number"
console.log(0 === -0);           // true
console.log(1 / 0);              // Infinity
console.log(typeof Infinity);     // "number"
