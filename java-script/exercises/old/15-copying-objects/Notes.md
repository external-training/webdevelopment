# 15 — Copying Objects

## Starting point

- Open `http://localhost:5500/java-script/exercises/15-copying-objects/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Create a shallow copy and change a top-level property.

    ```javascript
    const shallow = { ...task };
    shallow.title = 'Deploy';
    console.log(task.title, shallow.title, task === shallow);
    ```

    - Results: Review code, Deploy, false.

- Mutate a nested object and array through the shallow copy.

    ```javascript
    shallow.assignee.name = 'Sam';
    shallow.tags.push('urgent');
    console.log(task.assignee.name, task.tags);
    console.log(task.assignee === shallow.assignee);
    ```

    - Results: Sam, review and urgent, true. Only the outer object was copied.

- Copy the nested structures explicitly.

    ```javascript
    const independent = { ...task, assignee: { ...task.assignee }, tags: [...task.tags] };
    independent.assignee.name = 'Morgan';
    independent.tags.push('done');
    console.log(task.assignee.name, task.tags);
    ```

    - The original still contains Sam and two tags. This is sufficient for the known structure, not a generic deep-copy algorithm.

- Create a deep copy with `structuredClone()`.

    ```javascript
    const deep = structuredClone(task);
    deep.assignee.name = 'Taylor';
    deep.tags.push('later');
    console.log(task.assignee.name, task.tags);
    console.log(deep.assignee === task.assignee);
    ```

    - Results: Sam, review and urgent, false. Structured cloning supports many built-in data types and cycles, but not functions or DOM nodes; it does not preserve every property descriptor or custom prototype.

- Temporarily try to clone a function.

    ```javascript
    console.log(structuredClone(() => 1));
    ```

    - Reload → `DataCloneError`. Remove the statement.

## References (MDN)

- [Spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [structuredClone](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)
