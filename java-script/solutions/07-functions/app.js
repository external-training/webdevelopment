'use strict';

const estimatedMinutes = 45;
const spentMinutes = 15;

function calculateRemaining(estimated, spent = 5) {
    return estimated - spent;
}

console.log(calculateRemaining(estimatedMinutes, spentMinutes));

console.log(calculateRemaining('45', '15'));
console.log(calculateRemaining(45, '15'));
console.log(calculateRemaining(45, 'invalid'));

console.log(calculateRemaining(45));
console.log(calculateRemaining(45, 15, 99));

console.log(calculateRemaining(45, undefined));
console.log(calculateRemaining(45, 0));
console.log(calculateRemaining(45, null));

const calculateHours = function (minutes) {
    return minutes / 60;
};

console.log(calculateHours(90));
console.log(typeof calculateHours);

const convertToHours = calculateHours;
console.log(convertToHours(120));
console.log(typeof convertToHours);

function printTitle(title) {
    console.log(title);
}

console.log(printTitle('Review code'));
