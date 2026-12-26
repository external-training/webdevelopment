'use strict';

const planned = ['Review code', 'Write tests'];
const task = { title: 'Review code', minutes: 45 };

const all = [...planned, 'Deploy'];
console.log(all, planned);
console.log(Math.max(...[10, 45, 30]));

const updated = { ...task, minutes: 60 };
console.log(updated, task);
console.log({ minutes: 60, ...task });

const [first, ...others] = all;
const { title, ...details } = updated;
console.log(first, others);
console.log(title, details);

function total(label, ...values) {
    let sum = 0;
    for (const value of values) {
        sum += value;
    }
    return `${label}: ${sum}`;
}
console.log(total('Minutes', 10, 20, 30));
console.log(total('Minutes'));

console.log({ ...task });
