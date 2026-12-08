'use strict';

function remaining(estimated, spent) {
    const result = estimated - spent;
    return result;
}
function describeTask(title, estimated, spent) {
    const minutes = remaining(estimated, spent);
    return `${title}: ${minutes} minutes left`;
}
