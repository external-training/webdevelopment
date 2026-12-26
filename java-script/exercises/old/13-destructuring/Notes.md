# 13 — Destructuring

## Starting point

- Open `http://localhost:5500/java-script/exercises/13-destructuring/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Extract array elements, skipping an index.

    ```javascript
    const [first, , third] = titles;
    console.log(first, third);
    const [only, missing = 'Unassigned'] = ['Review'];
    console.log(only, missing);
    ```

    - Results: Review code, Deploy; Review, Unassigned. Array destructuring follows iterable order. Defaults apply to missing or `undefined` values, not `null`.

- Swap two bindings without a temporary variable.

    ```javascript
    let left = 1;
    let right = 2;
    [left, right] = [right, left];
    console.log(left, right);
    ```

    - Result: `2 1`.

- Extract object properties, rename one and provide a default.

    ```javascript
    const { title, minutes: duration, completed = false } = task;
    console.log(title, duration, completed);
    const { assignee: { name } } = task;
    console.log(name);
    ```

    - Results: Review code, 45, false; Alex. Object patterns match property names, not order. The nested pattern extracts `name`, not a binding called `assignee`.

- Assign to an existing binding using an object pattern.

    ```javascript
    let currentTitle;
    ({ title: currentTitle } = task);
    console.log(currentTitle);
    ```

    - Parentheses distinguish an object assignment from a block.

- Destructure a function result and an object parameter.

    ```javascript
    function splitMinutes(value) {
        return [Math.floor(value / 60), value % 60];
    }
    const [hours, remainder] = splitMinutes(90);
    console.log(hours, remainder);
    function describe({ title, minutes = 30 }) {
        return `${title}: ${minutes} min`;
    }
    console.log(describe(task));
    console.log(describe({ title: 'Deploy' }));
    ```

    - Results: `1 30`; Review code: 45 min; Deploy: 30 min.

- Compare defaults for undefined and null.

    ```javascript
    const { minutes: a = 30 } = { minutes: undefined };
    const { minutes: b = 30 } = { minutes: null };
    console.log(a, b);
    ```

    - Result: `30 null`. Destructuring does not deep-copy nested values.

## References (MDN)

- [Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
