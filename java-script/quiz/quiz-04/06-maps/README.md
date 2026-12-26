# Quiz 04 — Group F — Maps

## Learning objectives

- Create a Map and use its basic operations.
- Use arbitrary key types and explain how object keys are compared.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-04/06-maps/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Open `app.js` in your editor.

## Presentation assignment

You have up to 15 minutes to prepare a short presentation about JavaScript maps, key–value pairs and object keys.

Use the following topics and code examples to prepare your presentation. Demonstrate the JavaScript code in your editor and show its output in the Node.js REPL console. No additional presentation slides are required.

No additional presentation slides are required.

## Tasks

### 1. Creating and updating a Map

A Map stores key–value pairs and accepts keys of any JavaScript type. It can be initialized with an iterable of entry pairs.

- Execute the following code and inspect its output:

    ```javascript
    const durations = new Map(entries);
    durations.set('deploy', 15);
    durations.set('review', 60);

    console.log(durations.size, durations.get('review'));
    console.log(durations.has('deploy'), durations.get('missing'));
    ```

- Use this example to explain:
    - Explain how `set()` adds or updates an entry and how size changes.
    - Explain how `has()` can distinguish a missing key from a stored undefined value.

### 2. Iterating over a Map

A Map is iterable. Its default iterator yields two-element arrays holding the key and value.

- Execute the following code and inspect its output:

    ```javascript
    for (const entry of durations) {
        console.log(entry[0], entry[1]);
    }
    ```

- Use this example to explain:
    - Identify the values at index 0 and index 1.
    - Predict the iteration order. 
    - Does changing an existing value move the entry to the end?

### 3. Objects as keys

Unlike ordinary object property names, Map keys can themselves be objects and retain their identity.

- Execute the following code and inspect its output:

    ```javascript
    const key = { id: 1 };
    durations.set(key, 90);

    console.log(durations.get(key));
    console.log(durations.get({ id: 1 }));
    console.log(durations.delete('tests'));
    ```

- Use this example to explain:
    - Compare the lookups using the original key and the new object.
    - Explain what `delete()` reports and how Map keys differ from ordinary object property names.

### Optional — Iterating over keys and values

- Inspect `durations.keys()` and `durations.values()` using `for...of`.

## References

- [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)

## Solution

[Maps - Solution](./solution/README.md)
