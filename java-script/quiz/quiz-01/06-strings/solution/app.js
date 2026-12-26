'use strict';

const taskTitle = 'Review code';
const estimatedMinutes = 45;
const spentMinutes = 15;
const remainingMinutes = 30;

console.log(taskTitle + ': ' + remainingMinutes + ' minutes left');
console.log(`Task: ${taskTitle}`);
console.log(`${taskTitle}: ${remainingMinutes} minutes left`);
console.log(`Task: ${taskTitle}
Estimated: ${estimatedMinutes} minutes
Spent: ${spentMinutes} minutes
Remaining: ${estimatedMinutes - spentMinutes} minutes`);

console.log(taskTitle.length);
console.log(taskTitle.toUpperCase());
console.log(taskTitle.toLowerCase());
console.log(taskTitle.includes('code'));

console.log('A'.length);
console.log('😀'.length);
