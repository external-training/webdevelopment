'use strict';

const rawMinutes = '0';
const minutes = Number(rawMinutes);

console.log(rawMinutes == minutes);
console.log(rawMinutes === minutes);
console.log(0 == false, 0 === false);
console.log(null == undefined, null === undefined);
console.log('' == 0, '' === 0);

console.log(rawMinutes != minutes);
console.log(rawMinutes !== minutes);

console.log(NaN === NaN);
console.log(0 === -0);

console.log(1n == 1, 1n === 1);

console.log(Boolean(false), Boolean(0), Boolean(-0));
console.log(Boolean(''), Boolean(undefined), Boolean(null));
console.log(Boolean(NaN), Boolean(0n));

console.log(Boolean('0'), Boolean('false'));
console.log(Boolean(-1), Boolean(' '));

console.log(Boolean('0'));
console.log('0' == false);

if (rawMinutes) {
    console.log('Input supplied');
}

if (minutes) {
    console.log('Minutes supplied');
} else {
    console.log('Minutes are zero');
}

console.log(true && false, true || false, !rawMinutes);
console.log('' || 'Default title');
console.log('Review code' || 'Default title');
console.log(0 && 'Ready');
console.log(30 && 'Ready');

console.log(!rawMinutes);
console.log(!!rawMinutes);
console.log(!!minutes);

let checks = 0;
false && (checks += 1);
true || (checks += 1);
console.log(checks);

true && (checks += 1);
false || (checks += 1);
console.log(checks);
