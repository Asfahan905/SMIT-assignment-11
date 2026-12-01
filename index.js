// Q1

// let ch = prompt("Enter a character:");
// let code = ch.charCodeAt(0); 

// let result;

// if (code >= 48 && code <= 57) {
//   result = ch + " is a Number";
// } else if (code >= 65 && code <= 90) {
//   result = ch + " is an Uppercase letter";
// } else if (code >= 97 && code <= 122) {
//   result = ch + " is a Lowercase letter";
// } else {
//   result = ch + " is not a number or a letter";
// }

// alert(result);
// console.log(result);


// Q2

// let num1 = parseInt(prompt("Enter first integer:"));
// let num2 = parseInt(prompt("Enter second integer:"));

// let result;

// if (num1 > num2) {
//   result = num1 + " is larger than " + num2;
// } else if (num2 > num1) {
//   result = num2 + " is larger than " + num1;
// } else {
//   result = "Both numbers are equal (" + num1 + " = " + num2 + ")";
// }

// alert(result);
// console.log(result);

// Q3

// let num = parseFloat(prompt("Enter a number:"));
 
// let result;
 
// if (num > 0) {
//   result = num + " is Positive";
// } else if (num < 0) {
//   result = num + " is Negative";
// } else if (num === 0) {
//   result = "The number is Zero";
// } else {
//   result = "Invalid input: please enter a number";
// }
 
// alert(result);
// console.log(result);

// Q4

// function isVowel(ch) {
//   ch = ch.toLowerCase(); 

//   if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
//     return true;
//   } else {
//     return false;
//   }
// }

// let input = prompt("Enter a character:");
// let result = isVowel(input);

// alert(result);
// console.log(result);


// Q5

// let correctPassword = "secret123";

// let userPassword = prompt("Enter your password:");

// let message;

// if (userPassword === null || userPassword === "") {
//   message = "Please enter your password";
// } else if (userPassword === correctPassword) {
//   message = "Correct! The password you entered matches the original password";
// } else {
//   message = "Incorrect password";
// }

// alert(message);
// console.log(message);

// Q6

// var greeting;
// var hour = 13;

// if (hour < 18) {
//   greeting = "Good day";
// } else {
//   greeting = "Good evening";
// }

// console.log(greeting); 
// alert(greeting);


// Q7

// let time = parseInt(prompt("Enter time in 24 hour format (e.g. 1900):"));

// let message;

// if (time >= 0 && time < 1200) {
//   message = "Good morning!";
// } else if (time >= 1200 && time < 1700) {
//   message = "Good afternoon!";
// } else if (time >= 1700 && time < 2100) {
//   message = "Good evening!";
// } else if (time >= 2100 && time <= 2359) {
//   message = "Good night!";
// } else {
//   message = "Invalid time";
// }

// alert(message);
// console.log(message);