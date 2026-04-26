let name = "John";

let msg = `Hello ${name}`;

let arr = [1,2,3];
let newArr = [...arr];

function sum(...nums) {
  return nums.reduce((a,b) => a+b);
}