'use strict';

const titles = ['Review code', 'Write tests', 'Deploy'];
const task = { title: 'Review code', minutes: 45, assignee: { name: 'Alex' } };

const [first, , third] = titles;
console.log(first, third);
const [only, missing = 'Unassigned'] = ['Review'];
console.log(only, missing);

let left = 1;
let right = 2;
[left, right] = [right, left];
console.log(left, right);

const { title, minutes: duration, completed = false } = task;
console.log(title, duration, completed);
const { assignee: { name } } = task;
console.log(name);

let currentTitle;
({ title: currentTitle } = task);
console.log(currentTitle);

function splitMinutes(value) {
    return [Math.floor(value / 60), value % 60];
}
const [hours, remainder] = splitMinutes(90);
console.log(hours, remainder);
function describe({ title, minutes = 30 }) {
    return `${title}: ${minutes} min`;
}
console.log(describe(task));
console.log(describe({ title: 'Deploy' }));

const { minutes: a = 30 } = { minutes: undefined };
const { minutes: b = 30 } = { minutes: null };
console.log(a, b);
