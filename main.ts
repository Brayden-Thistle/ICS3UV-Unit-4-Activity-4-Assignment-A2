/**
 * @author Brayden Thistle
 * @version 1.0.0
 * @date 2026-01-06
 * @fileoverview this program is a calculator
 */

//variables
let firstnumber: number;
let secondnumber: number;
let answer1 = 0;

//options
console.log("welcome to my calculator program");
console.log("Which operation would you like to perform today? (select by typing the letter in front of te operation)");
console.log("a. add");
console.log("b. subtract");
console.log("c. multiply");
console.log("d. divide");
console.log("e. absolute value");
console.log("f. round");
console.log("g. raise to an exponent");
console.log("h. square root");

//asks the user what they want to calculate
const response = String(prompt("Which one do you choose:"))

//addiiton
if (response === "a") {
  firstnumber = Number(prompt("Enter the first number:"));
  secondnumber = Number(prompt("Enter the second number:"));
  answer1 = firstnumber + secondnumber
  console.log(`The answer is: ${answer1}`);
  //subtraction
} else if (response === "b") {
  firstnumber = Number(prompt("Enter the first number:"));
  secondnumber = Number(prompt("Enter the second number:"));
  answer1 = firstnumber - secondnumber
  console.log(`The answer is: ${answer1}`);
  //multiplication
} else if (response === "c") {
  firstnumber = Number(prompt("Enter the first number:"));
  secondnumber = Number(prompt("Enter the second number:"));
  answer1 = firstnumber * secondnumber
  console.log(`The answer is: ${answer1}`)
  //division
} else if (response === "d") {
  firstnumber = Number(prompt("Enter the first number:"));
  secondnumber = Number(prompt("Enter the second number:"));
  answer1 = firstnumber / secondnumber
  console.log(`The answer is: ${answer1}`)
  //absolute value
} else if (response === "e") {
  firstnumber = Number(prompt("Enter the non-negative number"));
  answer1 = firstnumber
  console.log(`Your answer is: ${answer1}`)
  //round
} else if (response === "f") {
  firstnumber = Number(prompt("What are you rounding:"));
  answer1 = Math.round(firstnumber)
  console.log(`Your answer is: ${answer1}`)
  //raise to an exponent
} else if (response === "g") {
  firstnumber = Number(prompt("What is your number:"));
  secondnumber = Number(prompt("What is your exponent"));
  answer1 = firstnumber ** secondnumber
  console.log(`Your answer is: ${answer1}`)
  //square root
} else if (response === "h") {
  firstnumber = Number(prompt("what do you have to square root:"));
  answer1 = Math.sqrt(firstnumber)
  console.log(`The square root of ${firstnumber} is ${answer1}`)
  //if the user selects an option that doesnt exist
} else {
  console.log("This option does not exist.");
}

console.log("\nDone.");



