'use strict';

const titles = ['Review code', 'Deploy', 'Review code'];

const unique = new Set(titles);
console.log(unique.size);
console.log(unique.has('Deploy'));
console.log(unique.has('Missing'));

unique.add('Write tests');
unique.add('Deploy');
console.log(unique.delete('Review code'));

for (const title of unique) {
    console.log(title);
}

const first = { id: 1 };
const second = { id: 1 };
const tasks = new Set([first, second, first]);

console.log(tasks.size);
console.log(tasks.has({ id: 1 }));
console.log(tasks.has(first));
