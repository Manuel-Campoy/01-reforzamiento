console.log(x); // ReferenceError (TDZ)
let x = 10;

console.log(y); // undefined (por var hoisting, pero es mala idea)
var y = 10;
