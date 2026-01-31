let prompt = require("prompt-sync")()
let s = prompt("enter a word")
let letter = prompt("enter a letter")
let count = 0;
let len = s.length;
for(let i=0; i<s.length; i++){
    if(s[i] === letter) count++
}
let per = Math.floor((count/len)*100);
console.log(per);