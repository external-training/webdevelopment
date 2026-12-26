'use strict';

const tasks = ['Review code', 'Write tests', 'Deploy'];
const task = {
    title: 'Review code',
    estimatedMinutes: 45,
    completed: false
};

// Task 1
for (const title of tasks) {
    console.log(title);
}

for (const key in tasks) {
    console.log(key, typeof key, tasks[key]);
}

// Task 2
for (const key in task) {
    console.log(key, task[key]);
}

// Task 3
tasks.description = 'Workshop tasks';

for (const title of tasks) {
    console.log(title);
}

for (const key in tasks) {
    console.log(key, typeof key, tasks[key]);
}

console.log(tasks.length);

delete tasks.description;
