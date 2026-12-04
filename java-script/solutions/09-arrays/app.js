'use strict';

const tasks = ['Review code', 'Write tests', 'Deploy'];

console.log(tasks);
console.log(tasks[0], tasks[2]);
console.log(tasks.length);
console.log(tasks[tasks.length - 1]);
console.log(tasks[99]);
console.log(typeof tasks, Array.isArray(tasks));
console.log(Boolean([]));

const otherTasks = new Array('Plan', 'Implement');
const guessWhat = new Array(3);

console.log(otherTasks);
console.log(guessWhat.length, guessWhat[0]);

const mixedValues = ['Review code', 42, false];
console.log(mixedValues);

const numbers = [10, 20, 30];

numbers[5] = 60;
console.log(numbers);
console.log(numbers.length);

numbers.length = 2;
console.log(numbers);

tasks[0] = 'Review pull request';
console.log(tasks);

console.log(tasks.push('Read documents'));
console.log(tasks.unshift('Plan events'));
console.log(tasks);

console.log(tasks.pop());
console.log(tasks.shift());
console.log(tasks);

console.log(tasks.slice(0, 2));
console.log(tasks);

console.log(tasks.splice(1, 1));
console.log(tasks);

tasks.splice(1, 0, 'Write tests');
console.log(tasks);

console.log(tasks.indexOf('Write tests'));
console.log(tasks.indexOf('Missing task'));
console.log(tasks.includes('Deploy'));
console.log(tasks.includes('deploy'));
