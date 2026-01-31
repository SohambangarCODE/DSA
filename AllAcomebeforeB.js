let prompt = require("prompt-sync");
let s = prompt("enter a string");
let seenB = false;
for (let i = 0; i < s.length; i++) {
  if (s[i] == "b") {
    seenB = true;
  } else if (s[i] === "a" && seenB) {
    return false;
  }
}
