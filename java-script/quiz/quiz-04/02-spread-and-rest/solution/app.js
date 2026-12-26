'use strict';

const planned = ['Review code', 'Write tests'];
const task = { title: 'Review code', minutes: 30 };

const all = [...planned, 'Deploy'];
console.log(all, planned);
console.log(Math.max(...[10, 45, 30]));

console.log({ ...task, minutes: 60 });
console.log({ minutes: 60, ...task });
console.log(task);

function total(label, ...values) {
    let sum = 0;
    for (const value of values) {
        sum += value;
    }
    return `${label}: ${sum}`;
}

console.log(total('Minutes', 10, 20, 30));
console.log(total('Minutes'));

const [first, ...others] = all;
const { title, ...details } = task;
console.log(first, others, title, details);
