// Check if Number Has Equal Digit Count and Digit Value
let prompt = require("prompt-sync")();
let num = prompt("Enter A Number: ");
// Write your code here
let firstDigit = num[0];
let count = 0;
for (let i = 1; i < num.length; i++) {
  if (num[i] === firstDigit) {
    count++;
  }
}
if (count == firstDigit)  console.log(true);
else console.log(false);
;
