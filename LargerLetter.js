let prompt = require("prompt-sync")();
let s = prompt("Enter a String: ");
// Write your code here
let upLetters = new Set();
let lowLetters = new Set();
for (let i = 0; i < s.length; i++) {
  let ascii = s.charCodeAt(i);
  if (ascii >= 65 && ascii <= 90) {
    upLetters.add(s[i]);
  }
  if (ascii >= 97 && ascii <= 122) {
    lowLetters.add(s[i]);
  }
}
for (let i = 90; i > 64; i--) {
  let upperCase = String.fromCharCode(i);
  let lowerCase = String.fromCharCode(i + 32);

  if (upLetters.has(upperCase) && lowLetters.has(lowerCase)) {
    console.log(upperCase);
     ;
  }
}

return "";

module.exports = Solution;
