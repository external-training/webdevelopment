'use strict';

const taskData = ['Review code', 45, false];
console.log(taskData[0], taskData[1], taskData[2]);

const task = {
    title: 'Review code',
    estimatedMinutes: 45,
    completed: false
};

console.log(task.title, task.estimatedMinutes, task.completed);
console.log(typeof task);
console.log(Boolean({}));

console.log(task['title']);
const prop = 'estimatedMinutes';
console.log(task[prop]);
console.log(task.prop);

task.completed = true;
console.log(task.completed);

task.priority = 'high';
console.log(task.priority);

task['assigned-to'] = 'Alice';
console.log(task['assigned-to']);

delete task['assigned-to'];
console.log(task['assigned-to']);
console.log(task);

task.deadline = undefined;

console.log(task.deadline);
console.log(task.description);
console.log('deadline' in task);
console.log('description' in task);

console.log(Object.hasOwn(task, 'deadline'));
console.log(Object.hasOwn(task, 'description'));

task.tags = ['review', 'backend'];
task.assignee = {
    name: 'Bob'
};

console.log(task.tags[0], task.tags.length);
console.log(task.assignee.name);

task.calculateRemaining = function (estimated, spent) {
    return estimated - spent;
};

console.log(task.calculateRemaining(task.estimatedMinutes, 10));
