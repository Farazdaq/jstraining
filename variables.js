// 1. Using var (function-scoped)
{var name = "John";}
var age = 25;
var isStudent = true;
 

console.log(name);
// 2. Using let (block-scoped)
let firstName = "Jane";
let score = 95.5;
let isEmployed = false;
 
 console.log(firstName);


// 3. Using const (block-scoped, cannot be reassigned)
const PI = 3.14159;
const DAYS_IN_WEEK = 7;
const USER_ROLE = "admin";



// 4. Different data types
// String
let message = "Hello, World!";
let singleQuote = 'JavaScript';

// Number
let integer = 42;
let float = 3.14;
let negative = -10;

// Boolean
let isActive = true;
let isLoggedIn = false;

// Undefined
let undefinedVar;

// Null
let nullVar = null;

// Array
let colors = ["red", "green", "blue"];
let numbers = [1, 2, 3, 4, 5];

// Object
let person = {
    name: "Alice",
    age: 30,
    isStudent: false
};

// Symbol (unique identifier)
const uniqueId = Symbol("id");

// BigInt (for large numbers)
const bigNumber = BigInt(9007199254740991);

// Examples of using template literals
let user = "Bob";
let greeting = `Welcome back, ${user}!`;

// Example of dynamic typing
let dynamic = 42;        // Number
dynamic = "42";          // Now it's a String
dynamic = true;          // Now it's a Boolean
