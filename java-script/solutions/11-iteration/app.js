'use strict';

const tasks = ['Review code', 'Write tests', 'Deploy'];
const task = {
    title: 'Review code',
    estimatedMinutes: 45,
    completed: false
};

for (const title of tasks) {
    console.log(title);
}

console.log('A😀B'.length);

for (const char of 'A😀B') {
    console.log(char);
}

const emptySlots = new Array(3);
const undefinedValues = [undefined, undefined, undefined];

console.log(emptySlots, emptySlots.length, emptySlots[0]);
console.log(undefinedValues, undefinedValues.length, undefinedValues[0]);
console.log(0 in emptySlots, 0 in undefinedValues);

for (const key in task) {
    console.log(key, task[key]);
}

for (const i in tasks) {
    console.log(i, typeof i, tasks[i]);
}
