let prompt = require("prompt-sync")();
let num = prompt("Enter A Number: ");
// Write your code here
let goodInt = "";
let best = "";
for (let i = 0; i < num.length - 2; i++) {
  goodInt = num[i];
  if (num[i] === num[i + 1] && num[i] === num[i + 2]) {
    goodInt = num[i] + num[i] + num[i];

    if (best == "" || goodInt > best) {
      best = goodInt;
    }
  }
}
if (best) {
  console.log(best);
} else {
  console.log(-1);
}
