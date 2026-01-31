let prompt = require("prompt-sync")();
let s = prompt("enter a word");
let count = 0;
for (let i = 0; i < s.length; i++) {
  if (s[i] === "*") {
    count++;
  }
}
console.log(count);
