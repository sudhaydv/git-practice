// JavaScript Basics

console.log("Welcome to JavaScript!");

// Variables
let name = "Sudha";
let age = 20;

// Display values
console.log("Name:", name);
console.log("Age:", age);

// Function
function greet(userName) {
    return "Hello, " + userName + "!";
}

console.log(greet(name));

// Loop
console.log("Numbers from 1 to 5:");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// Array
let fruits = ["Apple", "Banana", "Mango"];
console.log("Fruits:");
for (let fruit of fruits) {
    console.log(fruit);
}

// If-Else
let marks = 75;

if (marks >= 40) {
    console.log("Result: Pass");
} else {
    console.log("Result: Fail");
}