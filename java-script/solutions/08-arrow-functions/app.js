'use strict';

const calculateHours = (minutes) => minutes / 60;

const calculateRemaining = (estimated, spent = 0) => {
    const remaining = estimated - spent;
    return remaining < 0 ? 0 : remaining;
};

console.log(calculateHours(90));
console.log(calculateRemaining(45, 15));
console.log(calculateRemaining(15, 45));

const getTitle = () => 'Task Manager';
console.log(getTitle());
