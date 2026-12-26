'use strict';

const title = 'Review code';
const minutes = 0;
const property = 'priority';

const task = {
    title,
    minutes,
    [property]: 'high',
    format(duration) {
        return `${duration} min`;
    }
};

console.log(task);
console.log(task.format(45));

console.log(minutes || 30, minutes ?? 30);
console.log('' || 'Unknown', '' ?? 'Unknown');
console.log(null ?? 30, undefined ?? 30);

console.log(task.assignee?.name);
console.log(task.assignee?.name ?? 'Unassigned');
console.log(task.finish?.());

console.log(Object.keys(task));
console.log(Object.values(task));
console.log(Object.entries(task));
