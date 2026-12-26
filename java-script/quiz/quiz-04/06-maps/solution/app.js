'use strict';

const entries = [['review', 45], ['tests', 30]];

const durations = new Map(entries);
durations.set('deploy', 15);
durations.set('review', 60);

console.log(durations.size, durations.get('review'));
console.log(durations.has('deploy'), durations.get('missing'));

for (const entry of durations) {
    console.log(entry[0], entry[1]);
}

const key = { id: 1 };
durations.set(key, 90);

console.log(durations.get(key));
console.log(durations.get({ id: 1 }));
console.log(durations.delete('tests'));

for (const mapKey of durations.keys()) console.log(mapKey);
for (const value of durations.values()) console.log(value);
