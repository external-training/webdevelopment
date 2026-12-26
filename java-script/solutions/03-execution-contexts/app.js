'use strict';

function remaining(estimated, spent) {
    const result = estimated - spent;
    return result;
}
function describeTask(title, estimated, spent) {
    const minutes = remaining(estimated, spent);
    return `${title}: ${minutes} minutes left`;
}

console.log(describeTask('Review code', 45, 15));
console.log(describeTask('Deploy', 20, 5));
