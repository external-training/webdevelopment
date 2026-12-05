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

function readTitle() {
    return title;
}
function caller() {
    const title = 'Caller task';
    return readTitle();
}
console.log(caller());

var workshopLegacy = 1;
let workshopModern = 2;
console.log(globalThis.workshopLegacy, globalThis.workshopModern);
