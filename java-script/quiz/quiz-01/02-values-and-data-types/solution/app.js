'use strict';

console.log(typeof 42);
console.log(typeof 3.5);
console.log(typeof 'JavaScript');
console.log(typeof true);
console.log(typeof false);
console.log(typeof '42');
console.log(typeof 'A');
console.log(typeof "A");
console.log(typeof (typeof 42));

let missingValue;

console.log(missingValue, typeof missingValue);

missingValue = null;

console.log(missingValue, typeof missingValue);
console.log(typeof undefined);
console.log(typeof null);
