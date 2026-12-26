# 14 — Spread and Rest

## Starting point

- Open `http://localhost:5500/java-script/exercises/14-spread-and-rest/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Expand an array into a new array and into function arguments.

    ```javascript
    const all = [...planned, 'Deploy'];
    console.log(all, planned);
    console.log(Math.max(...[10, 45, 30]));
    ```

    - Spread expands iterable values; the original array is unchanged. Maximum: `45`.

- Merge objects and override a property.

    ```javascript
    const updated = { ...task, minutes: 60 };
    console.log(updated, task);
    console.log({ minutes: 60, ...task });
    ```

    - Later properties win. Object spread copies own enumerable properties, not the prototype or non-enumerable properties. Copies are shallow (next unit).

- Collect remaining elements and remaining properties.

    ```javascript
    const [first, ...others] = all;
    const { title, ...details } = updated;
    console.log(first, others);
    console.log(title, details);
    ```

    - Rest collects rather than expands. It must be last in the pattern.

- Use a rest parameter to receive an arbitrary number of arguments.

    ```javascript
    function total(label, ...values) {
        let sum = 0;
        for (const value of values) {
            sum += value;
        }
        return `${label}: ${sum}`;
    }
    console.log(total('Minutes', 10, 20, 30));
    console.log(total('Minutes'));
    ```

    - Results: Minutes: 60; Minutes: 0. Rest parameters are real arrays, exclude earlier named parameters and must be last. Unlike `arguments`, they work with arrows.

- Compare array spread with object spread using the supplied object.

    ```javascript
    console.log({ ...task });
    ```

    - Object spread does not require an iterable. Array spread does.

- Temporarily append an attempt to spread the plain object into an array.

    ```javascript
    console.log([...task]);
    ```

    - Reload → `TypeError`. Remove the statement.

## References (MDN)

- [Spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [Rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)
- [Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)
