// Remove Digit From Number to Maximize Result
let prompt = require("prompt-sync")();
let number = prompt("Enter A Number: ");
// Write your code here
let count = 0;
let multiTime = "";
let finalNumber;
for (let i = 0; i < number.length; i++) {
  let current = number[i];
  for (let j = i + 1; j < number.length; j++) {
    if (current == number[j]) {
      count++;
      multiTime = current;
    }
  }
  finalNumber = number.replace(multiTime, "");
}
console.log(finalNumber);
