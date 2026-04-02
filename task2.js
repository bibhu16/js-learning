let num1 = 20;
let num2 = 6;

console.log(`Sum: ${num1 + num2}`);
console.log(`Difference: ${num1 - num2}`);
console.log(`Product: ${num1 * num2}`);
console.log(`Remainder: ${num1 % num2}`);

if (num1 > num2) {
  console.log("num1 is greater than num2");
} else {
  console.log("num1 is not greater than num2");
}

// Ternary operator for Pass/Fail
let score = 65;
let result = score >= 50 ? "Pass" : "Fail";
console.log("Result: " + result);
