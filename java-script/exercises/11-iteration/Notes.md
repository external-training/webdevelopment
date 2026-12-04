# 11 — Iteration

## Starting point

- Open `http://localhost:5500/java-script/exercises/11-iteration/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Iterate the array with a conventional `for` loop as a comparison.

    ```javascript
    for (let index = 0; index < tasks.length; index++) {
        console.log(tasks[index]);
    }
    ```

    - Do not teach the conventional loop.
    - Attendees know the construct from Java.

- Refactor the entire loop to use `for...of`.

    ```javascript
    for (const title of tasks) {
        console.log(title);
    }
    ```

    - Same three values. `for...of` reads values from an iterable, similar to Java’s enhanced for loop.
    - An iterable is a value that supports iteration through a sequence of values.
    - Arrays and strings are iterable; ordinary object literals are not iterable by default.
    - Sets and Maps are also iterable (covered later).
    - `const` is valid here: a new binding is created for each iteration.

- Use `for...of` with a string.

    ```javascript
    console.log('A😀B'.length);

    for (const char of 'A😀B') {
        console.log(char);
    }
    ```

    - Results: `4`, `A`, `😀`, `B`.
    - `length` counts UTF-16 code units; `for...of` iterates Unicode code points.
    - The emoji occupies two UTF-16 code units but represents one code point.
    - A code point does not always correspond to a complete visible character.

- Compare empty slots with elements containing `undefined` (see Exercise 09).

    ```javascript
    const emptySlots = new Array(3);
    const undefinedValues = [undefined, undefined, undefined];

    console.log(emptySlots, emptySlots.length, emptySlots[0]);
    console.log(undefinedValues, undefinedValues.length, undefinedValues[0]);
    console.log(0 in emptySlots, 0 in undefinedValues);
    ```

    - Both arrays have length `3`, and reading index `0` returns `undefined` in both cases.
    - The first array has three empty slots; the second has three actual elements with the value `undefined`.
    - Results of the property existence checks: `false`, `true`.
    - This distinction matters because array iteration methods can treat empty slots differently from actual elements.

- Use `for...in` on the supplied task object.

    ```javascript
    for (const key in task) {
        console.log(key, task[key]);
    }
    ```

    - Results: `title Review code`, `estimatedMinutes 45`, `completed false`.
    - `for...in` enumerates enumerable string property names, including inherited ones.
    - Use bracket notation to retrieve the value.

- Compare `for...in` on the array with `for...of`.

    ```javascript
    for (const i in tasks) {
        console.log(i, typeof i, tasks[i]);
    }
    ```

    - Keys are strings `0`, `1`, `2`, not the task titles. Prefer `for...of` when iterating array values.

- Temporarily add a named property to the array before the existing `for...of` loop over `tasks`.

    ```javascript
    tasks.description = 'Workshop tasks';
    ```

    - Reload and compare the output of the two existing loops over `tasks`.
    - `for...of` still produces the three task titles.
    - `for...in` produces an additional line: `description string Workshop tasks`.
    - Arrays are objects and can have additional named properties.
    - `for...in` enumerates property names, not just array indices.
    - `for...of` iterates array element values without visiting additional named properties.

- Remove the temporary property assignment and reload.

- Try `for...of` on the plain task object.

    ```javascript
    for (const value of task) {
        console.log(value);
    }
    ```

    - Reload → `TypeError`: ordinary object literals are not iterable by default.

- Remove the temporary code just added.
