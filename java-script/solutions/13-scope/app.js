'use strict';

const title = 'Global task';

function showScope() {
    const title = 'Local task';
    if (true) {
        const title = 'Block task';
        console.log(title);
    }
    console.log(title);
}

showScope();

console.log(title);

function compareDeclarations() {
    if (true) {
        var legacy = 10;
        let modern = 20;
        console.log(modern);
    }
    console.log(legacy);
}
compareDeclarations();

const course = 'JavaScript';

function outer() {
    const topic = 'Scope';

    function inner() {
        const detail = 'Lexical scope';
        console.log(course);
        console.log(topic);
        console.log(detail);
    }

    inner();
}

outer();

function readTitle() {
    return title;
}

function caller() {
    const title = 'Caller task';
    return readTitle();
}

console.log(caller());
