'use strict';

const titles = ['Review code', 'Write tests', 'Deploy'];
const task = { title: 'Review code', minutes: 45 };

const [first, , third] = titles;
console.log(first, third);

const [only, missing = 'Unassigned'] = ['Review'];
console.log(only, missing);

const { minutes: duration, title, completed = false } = task;
console.log(title, duration, completed);

const { value: missingValue = 30 } = {};
const { value: undefinedValue = 30 } = { value: undefined };
const { value: nullValue = 30 } = { value: null };
console.log(missingValue, undefinedValue, nullValue);

function describe({ title, minutes = 30 }) {
    return `${title}: ${minutes} min`;
}

console.log(describe(task));
console.log(describe({ title: 'Deploy' }));
