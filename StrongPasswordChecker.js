// Write your code here
let prompt = require("prompt-sync")();
let password = prompt("Enter A Strong Password: ");
let hasLower = false;
let hasUpper = false;
let hasDigit = false;
let hasSpecial = false;
let isValid = true;
let specialString = "!@#$%^&*()-+";
let isHave = password;
for (let i = 0; i < password.length; i++) {
  if (password.charCodeAt(i) >= 97 && password.charCodeAt(i) <= 122) {
    hasLower = true;
  }
  if (password.charCodeAt(i) >= 97 && password.charCodeAt(i) <= 122) {
    hasUpper = true;
  }
  if (password[i] >= 0 && password[i] <= 9) {
    hasDigit = true;
  }
  if (specialString.includes(password[i])) {
    hasSpecial = true;
  }
  if (i > 0) {
    if (password[i] == password[i - 1]) {
      isValid = false;
      break;
    }
  }
}

if (hasSpecial && hasDigit && hasUpper && hasLower) {
  console.log("strong");
} else console.log("Not strong");
