// Question 1
let marks = {
  math: 35,
  science: 72,
  english: 90,
};
let m1 = marks.math;
let m2 = marks.science;
let m3 = marks.english;

if (m1 < 35 || m2 < 35 || m3 < 35) {
  console.log("Grade: Fail, Status: Fail, Distinction: No");
} else {
  let avg = (m1 + m2 + m3) / 3;
  let grade = "";
  let distinction = "";

  if (avg >= 90) {
    grade = "A+";
  } else if (avg >= 75) {
    grade = "A";
  } else if (avg >= 60) {
    grade = "B";
  } else if (avg >= 50) {
    grade = "C";
  } else {
    grade = "Fail";
  }

  let status = avg >= 50 ? "Pass" : "Fail";

  distinction = avg >= 75 ? "Yes" : "No";

  console.log(
    `Grade: ${grade}, Status: ${status}, Distinction: ${distinction}`,
  );
}

// Question 2

let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234") {
  console.log("Login successful-Admin access granted");
} else if (username === "admin" && password === "0000") {
  console.log("Login Successful - User access granted");
} else {
  console.log("Invalid Login Attempt");
}

// // Question 3

let n = 10;

let evenCount = 0;
let oddCount = 0;
let totalSum = 0;

for (let i = 1; i <= n; i++) {
  totalSum = totalSum + i;

  if (i % 2 === 0) {
    evenCount++;
  } else {
    oddCount++;
  }
}
console.log("Even Count:", evenCount);
console.log("Odd Count:", oddCount);
console.log("Total Sum:", totalSum);

// Question 4

let cart = ["milk", "bread"];

cart.push("rice");
cart.pop();
cart.unshift("eggs");
cart.push("rice");
let exists = cart.includes("milk");
console.log(cart);
console.log("Milk exists in cart:", exists);

// Question 5

let group1 = ["Sita", "Ram"];
let group2 = ["Krishna", "Arjun"];

let merge = group1.concat(group2);
let str = merge.join("-");

merge[1] = "Super Ram";

console.log("Merged:", merge);
console.log("String:", str);
console.log("Updated:", merge);

// Question 6

let mark = [35, 80, 90, 45, 60];

let index = mark.indexOf(90);

console.log("Index of 90:", index);

let firstThree = mark.slice(0, 3);

console.log("First 3 Marks:", firstThree);

for (let i = 0; i < mark.length; i++) {
  if (mark[i] < 40) {
    mark.splice(i, 1);
    i--; 
  }
}

console.log("After Removing Failed:", mark);

