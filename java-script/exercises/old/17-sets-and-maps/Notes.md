# 17 — Sets and Maps

## Starting point

- Open `http://localhost:5500/java-script/exercises/17-sets-and-maps/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Remove duplicates with a Set and inspect its operations.

    ```javascript
    const unique = new Set(titles);
    console.log(unique.size, unique.has('Deploy'));
    unique.add('Write tests');
    unique.add('Deploy');
    unique.delete('Review code');
    console.log([...unique]);
    for (const title of unique) {
        console.log(title);
    }
    ```

    - Results: `2 true`; Deploy, Write tests. Sets contain unique values and iterate in insertion order. `size` is the count, not `length`. `add` returns the set, `delete` a boolean.

- Create a Map using entry pairs.

    ```javascript
    const durations = new Map([['review', 45], ['tests', 30]]);
    durations.set('deploy', 15);
    durations.set('review', 60);
    console.log(durations.size, durations.get('review'), durations.has('deploy'));
    console.log(durations.get('missing'));
    for (const [key, value] of durations) {
        console.log(key, value);
    }
    ```

    - Results: `3 60 true`, undefined. Map keys can have any type; updating an existing key does not move it to the end. Use `has` to distinguish missing keys from stored undefined.

- Use an object as a key and compare identity.

    ```javascript
    const key = { id: 1 };
    durations.set(key, 90);
    console.log(durations.get(key), durations.get({ id: 1 }));
    console.log(durations.delete('tests'));
    console.log([...durations]);
    ```

    - Results: `90 undefined`, `true`. Sets and Maps use SameValueZero; object keys use identity. NaN matches itself; signed zeros are treated alike.

- Convert between a plain object and a Map.

    ```javascript
    const fromObject = new Map(Object.entries({ review: 45, deploy: 15 }));
    console.log([...fromObject.keys()], [...fromObject.values()]);
    fromObject.clear();
    console.log(fromObject.size);
    ```

    - Result after clear: `0`. Set also has `clear()`. Callback-based iteration is deferred to Exercise 21.

## References (MDN)

- [Keyed collections](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections)
- [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
- [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
