// Declare variables
let name = "Sanju Samson";
let age = 25;
let course = "Cse";
let isEnrolled = true;

function printStudentDetails() {
  console.log("Name: " + name);
  console.log("Age: " + age);
  console.log("Course: " + course);
  let status = isEnrolled ? "Enrolled" : "Not Enrolled";
  console.log("Status: " + status);
}

// Call the function
printStudentDetails();
