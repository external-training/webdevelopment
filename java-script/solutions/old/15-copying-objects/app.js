'use strict';

const task = { title: 'Review code', assignee: { name: 'Alex' }, tags: ['review'] };

const shallow = { ...task };
shallow.title = 'Deploy';
console.log(task.title, shallow.title, task === shallow);

shallow.assignee.name = 'Sam';
shallow.tags.push('urgent');
console.log(task.assignee.name, task.tags);
console.log(task.assignee === shallow.assignee);

const independent = { ...task, assignee: { ...task.assignee }, tags: [...task.tags] };
independent.assignee.name = 'Morgan';
independent.tags.push('done');
console.log(task.assignee.name, task.tags);

const deep = structuredClone(task);
deep.assignee.name = 'Taylor';
deep.tags.push('later');
console.log(task.assignee.name, task.tags);
console.log(deep.assignee === task.assignee);
