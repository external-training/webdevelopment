'use strict';

const task = {
    title: 'Review code',
    describe: function () {
        return this.title;
    }
};

console.log(this === globalThis);
function inspectThis() {
    console.log(this);
}
inspectThis();

console.log(task.describe());
const otherTask = { title: 'Deploy', describe: task.describe };
console.log(otherTask.describe());

const detached = task.describe;
console.log(detached.call(otherTask));
console.log(detached.apply(task, []));
const bound = detached.bind(task);
console.log(bound());
console.log(bound.call(otherTask));

function describe(prefix, suffix) {
    return `${prefix}${this.title}${suffix}`;
}

console.log(describe.call(task, '[', ']'));
console.log(describe.apply(task, ['[', ']']));

task.inspect = function () {
    function regular() {
        return this;
    }
    const arrow = () => this;
    console.log(regular(), arrow() === task);
};
task.inspect();

const arrowMethod = () => this;
task.arrowMethod = arrowMethod;
console.log(task.arrowMethod() === globalThis);
console.log(arrowMethod.call(task) === globalThis);

function outer(value) {
    const read = () => arguments[0];
    return read(99);
}
console.log(outer(42));
