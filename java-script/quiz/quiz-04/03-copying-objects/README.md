# Quiz 04 — Group C — Copying Objects

## Learning objectives

- Distinguish reference assignment from shallow and deep copies.
- Investigate the identity of nested objects and arrays.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-04/03-copying-objects/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Open `app.js` in your editor.

## Presentation assignment

You have up to 15 minutes to prepare a short presentation about reference assignment, shallow copying and deep copying of objects.

Use the following topics and code examples to prepare your presentation. Demonstrate the JavaScript code in your editor and show its output in the Node.js REPL console.

No additional presentation slides are required.

## Tasks

### 1. Reference assignment and shallow copying

Assigning an object to another binding copies the reference value. `Object.assign(target, source)` copies own enumerable properties from the source into the target and returns the target. An empty target object creates a shallow copy.

- Execute the following code and inspect its output:

    ```javascript
    const sameTask = task;
    const shallow = Object.assign({}, task);
    shallow.title = 'Deploy';
    console.log(task === sameTask, task === shallow);
    console.log(task.title, shallow.title);
    ```

- Use this example to explain:
    - Compare the identities of `task`, `sameTask` and `shallow`.
    - Change the top-level title in `shallow` and explain why `task.title` is unchanged.

### 2. Nested objects in a shallow copy

A shallow copy copies each property value. If that value is an object reference, both outer objects still refer to the same nested object.

- Execute the following code and inspect its output:

    ```javascript
    shallow.assignee.name = 'Sam';
    shallow.tags.push('urgent');

    console.log(task.assignee.name, task.tags);
    console.log(task.assignee === shallow.assignee);
    ```

- Use this example to explain:
    - Predict the assignee name and the tags displayed for `task`.
    - Compare the identity of the nested assignee objects.
    - Explain why the original nested structures change when edited through shallow.

### 3. Deep copying

`structuredClone()` can copy an object graph containing supported values, including nested objects and arrays.

- Execute the following code and inspect its output:

    ```javascript
    const deep = structuredClone(task);
    deep.assignee.name = 'Taylor';
    deep.tags.push('done');

    console.log(task.assignee.name, task.tags);
    console.log(deep.assignee.name, deep.tags);
    console.log(task.assignee === deep.assignee);
    ```

- Use this example to explain:
    - Compare the names, tags and identity of the nested assignee objects.
    - Explain why changes to deep do not affect task.
    - Find an example of a value that `structuredClone()` cannot clone.

## References

- [Object.assign()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign)
- [structuredClone()](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)

## Solution

[Copying Objects - Solution](./solution/README.md)
