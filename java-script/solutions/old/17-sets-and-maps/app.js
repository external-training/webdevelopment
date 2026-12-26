'use strict';

const titles = ['Review code', 'Deploy', 'Review code'];

const unique = new Set(titles);
console.log(unique.size, unique.has('Deploy'));
unique.add('Write tests');
unique.add('Deploy');
unique.delete('Review code');
console.log([...unique]);
for (const title of unique) {
    console.log(title);
}

const durations = new Map([['review', 45], ['tests', 30]]);
durations.set('deploy', 15);
durations.set('review', 60);
console.log(durations.size, durations.get('review'), durations.has('deploy'));
console.log(durations.get('missing'));
for (const [key, value] of durations) {
    console.log(key, value);
}

const key = { id: 1 };
durations.set(key, 90);
console.log(durations.get(key), durations.get({ id: 1 }));
console.log(durations.delete('tests'));
console.log([...durations]);

const fromObject = new Map(Object.entries({ review: 45, deploy: 15 }));
console.log([...fromObject.keys()], [...fromObject.values()]);
fromObject.clear();
console.log(fromObject.size);
