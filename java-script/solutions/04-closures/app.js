'use strict';

function createCounter(start = 0) {
    let count = start;
    return function () {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter(), counter());

const first = createCounter();
const second = createCounter();
console.log(first(), first(), second(), first());

const fromTen = createCounter(10);
const fromZero = createCounter();
console.log(fromTen(), fromZero(), fromTen());

let title = 'Review code';
const readTitle = () => title;
title = 'Deploy';
console.log(readTitle());
