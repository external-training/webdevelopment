'use strict';

const task = {
    title: 'Review code',
    assignee: { name: 'Alex' },
    tags: ['review']
};

const sameTask = task;
const shallow = Object.assign({}, task);
shallow.title = 'Deploy';
console.log(task === sameTask, task === shallow);
console.log(task.title, shallow.title);

shallow.assignee.name = 'Sam';
shallow.tags.push('urgent');

console.log(task.assignee.name, task.tags);
console.log(task.assignee === shallow.assignee);

const deep = structuredClone(task);
deep.assignee.name = 'Taylor';
deep.tags.push('done');

console.log(task.assignee.name, task.tags);
console.log(deep.assignee.name, deep.tags);
console.log(task.assignee === deep.assignee);
