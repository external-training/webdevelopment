# 16 — Modern Object Syntax

## Starting point

- Open `http://localhost:5500/java-script/exercises/16-modern-object-syntax/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Create an object using property shorthand, a computed name and method shorthand.

    ```javascript
    const task = {
        title,
        minutes,
        [property]: 'high',
        describe() {
            return `${this.title}: ${this.minutes} min`;
        }
    };
    console.log(task, task.describe());
    ```

    - `title` is shorthand for `title: title`; `[property]` evaluates to `priority`. Method shorthand retains regular receiver-dependent `this`.

- Revisit the default-value problem deferred from Exercise 02.

    ```javascript
    console.log(minutes || 30);
    console.log(minutes ?? 30);
    console.log('' || 'Unknown', '' ?? 'Unknown');
    console.log(null ?? 30, undefined ?? 30);
    ```

    - Results: `30`, `0`; Unknown and an empty string; `30 30`. `??` returns the right operand only for `null` or `undefined`; both operators short-circuit. `??` does not validate numeric input.

- Temporarily mix `??` and `||` without grouping.

    ```javascript
    console.log(null ?? 0 || 30);
    ```

    - Reload → `SyntaxError`. Remove the line. Use parentheses to make grouping explicit.

- Access a missing nested value safely.

    ```javascript
    console.log(task.assignee?.name);
    console.log(task.assignee?.name ?? 'Unassigned');
    console.log(task['reviewer']?.['name']);
    console.log(task.finish?.());
    ```

    - Results: undefined, Unassigned, undefined, undefined. Optional chaining stops only when the guarded value is nullish. Optional calls still throw if the property exists but is not callable.

- Enumerate own enumerable string-keyed properties.

    ```javascript
    const durations = { review: 45, tests: 30, deploy: 15 };
    console.log(Object.keys(durations));
    console.log(Object.values(durations));
    console.log(Object.entries(durations));
    for (const [name, duration] of Object.entries(durations)) {
        console.log(`${name}: ${duration}`);
    }
    ```

    - Keys, values and entries return arrays; inherited and symbol-keyed properties are excluded. Entries combine naturally with destructuring and `for...of`.

## References (MDN)

- [Object initializer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer)
- [Nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)
- [Optional chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
- [Object.entries](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/entries)
