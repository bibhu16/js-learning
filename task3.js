const add = (a, b) => a + b;
const greet = (name) => "Hello " + name;

// Output
console.log("Add : " + add(5, 3));
console.log("Greet : " + greet("Bibhu"));

// Function Expressions

const addExp = function (a, b) {
  return a + b;
};

const greetExp = function (name) {
  return "Hello " + name;
};

// Output
console.log("Add (Expression): " + addExp(10, 4));
console.log("Greet (Expression): " + greetExp("Prasad"));
