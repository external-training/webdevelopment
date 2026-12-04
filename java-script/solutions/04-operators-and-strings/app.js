'use strict';

const taskTitle = 'Review code';
const estimatedMinutes = 45;
const spentMinutes = 15;
let completedTasks = 2;

const remainingMinutes = estimatedMinutes - spentMinutes;
console.log(remainingMinutes);
console.log(7 / 2, 7 % 2, 2 ** 3);

console.log(1 / 0);
console.log(-1 / 0);
console.log(0 / 0);
console.log(typeof Infinity, typeof -Infinity, typeof NaN);

console.log(7 / 2);
console.log(7n / 2n);

completedTasks += 1;
completedTasks++;
console.log(completedTasks);
console.log(remainingMinutes > 0, spentMinutes >= estimatedMinutes);

console.log(10 + 20 / 2);
console.log((10 + 20) / 2);
console.log(2 ** 3 ** 2);
console.log(2 ** (3 ** 2));
console.log((2 ** 3) ** 2);

const budget = 1_000_000;
console.log(budget);

const summary = taskTitle + ': ' + remainingMinutes + ' minutes left';
console.log(summary);

const summary2 = `${taskTitle}: ${remainingMinutes} minutes left`;
console.log(summary2);

console.log(`Task: ${taskTitle}
Progress: ${(spentMinutes / estimatedMinutes) * 100}%
Remaining: ${remainingMinutes} minutes`);

console.log(taskTitle.length);
console.log(taskTitle.toUpperCase());
console.log(taskTitle.includes('code'));
console.log(taskTitle.startsWith('Review'));
console.log(taskTitle.slice(0, 6));

console.log('A'.length);
console.log('😀'.length);
