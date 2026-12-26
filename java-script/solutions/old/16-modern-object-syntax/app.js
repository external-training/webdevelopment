'use strict';

const title = 'Review code';
const minutes = 0;
const property = 'priority';

const task = {
    title,
    minutes,
    [property]: 'high',
    describe() {
        return `${this.title}: ${this.minutes} min`;
    }
};
console.log(task, task.describe());

console.log(minutes || 30);
console.log(minutes ?? 30);
console.log('' || 'Unknown', '' ?? 'Unknown');
console.log(null ?? 30, undefined ?? 30);

console.log(task.assignee?.name);
console.log(task.assignee?.name ?? 'Unassigned');
console.log(task['reviewer']?.['name']);
console.log(task.finish?.());

const durations = { review: 45, tests: 30, deploy: 15 };
console.log(Object.keys(durations));
console.log(Object.values(durations));
console.log(Object.entries(durations));
for (const [name, duration] of Object.entries(durations)) {
    console.log(`${name}: ${duration}`);
}
