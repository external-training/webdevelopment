'use strict';

const rawMinutes = '45';
const invalidInput = '45 minutes';

console.log(rawMinutes + 5);
console.log(rawMinutes - 5);
console.log(rawMinutes * 2);
console.log(rawMinutes / 5);

const minutes = Number(rawMinutes);
console.log(minutes + 5, typeof minutes);
console.log(String(rawMinutes - 5), typeof String(rawMinutes - 5));

console.log(Number(''), Number('   '));
console.log(Number(true), Number(false));
console.log(Number(null), Number(undefined));
console.log(Number(invalidInput));

const parsedMinutes = Number(invalidInput);
console.log(parsedMinutes, typeof parsedMinutes);
console.log(Number.isNaN(parsedMinutes));
console.log(Number.isFinite(minutes), Number.isFinite(parsedMinutes));
console.log(Number.isFinite(rawMinutes), Number.isFinite(Infinity));

console.log(isNaN(invalidInput));
console.log(Number.isNaN(invalidInput));
console.log(isFinite(rawMinutes));
console.log(Number.isFinite(rawMinutes));

console.log(+rawMinutes);
console.log(parseInt(invalidInput, 10));
console.log(parseInt('3.5 hours', 10));
console.log(parseFloat('3.5 hours'));
console.log(Number('3.5 hours'));
console.log(Number('1_000'));

console.log(0.1 + 0.2);
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER + 1);
console.log(Number.MAX_SAFE_INTEGER + 2);
console.log(9007199254740992n + 1n);
console.log(BigInt('9007199254740993'));

console.log(BigInt(9007199254740993));
console.log(BigInt('9007199254740993'));
console.log(Number(9007199254740993n));
