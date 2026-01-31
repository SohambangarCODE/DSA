const prompt = require("prompt-sync")();
let s = prompt("Enter a String: ");

let ans = "";
for (let i = 0; i < s.length; i++) {
  let ascii = s.charCodeAt(i);
  if (ascii >= 65 && ascii <= 90) {
    ans = ans + String.fromCharCode(ascii + 32);
  } else if (ascii >= 97 && ascii <= 122) {
    ans = ans + String.fromCharCode(ascii - 32);
  } else {
    ans = ans + s[i];
  }
}
console.log(ans);
