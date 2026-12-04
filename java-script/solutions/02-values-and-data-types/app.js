'use strict';

console.log(42, 3.5, 'JavaScript', true, false);

console.log(typeof 42, typeof 3.5);
console.log(typeof 'JavaScript', typeof true);

console.log(typeof 'A');
console.log(typeof "A");

let value = 42;
console.log(value, typeof value);

value = '42';
console.log(value, typeof value);

let missingValue;
console.log(missingValue, typeof missingValue);

missingValue = null;
console.log(missingValue, typeof missingValue);

console.log(9007199254740991);
console.log(9007199254740992);
console.log(9007199254740993);

let largeNumber = 9007199254740993n;

console.log(largeNumber, typeof largeNumber);
