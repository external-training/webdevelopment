# 08 — Arrow Functions

## Starting point

- Open `http://localhost:5500/java-script/exercises/08-arrow-functions/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Reload to establish the output: `1.5`, `30`, `0`.

- Refactor `calculateHours` to an arrow function with a block body.

    ```javascript
    const calculateHours = (minutes) => {
        return minutes / 60;
    };
    ```

    - The result stays the same.

- Refactor `calculateHours` again to use an expression body.

    ```javascript
    const calculateHours = (minutes) => minutes / 60;
    ```

    - Implicit return
- Parentheses around one simple parameter are optional.

    ```javascript
    const calculateHours = minutes => minutes / 60;
    ```

- Refactor `calculateRemaining` to an arrow function. 
    - Keep the block body.

    ```javascript
    const calculateRemaining = (estimated, spent = 0) => {
        const remaining = estimated - spent;
        return remaining < 0 ? 0 : remaining;
    };
    ```

    - Parentheses required for multiple parameters and default values. 
    - Explicit `return` required with a block body.

- Temporarily remove the return statement from `calculateRemaining`.

    ```javascript
    remaining < 0 ? 0 : remaining;
    ```

    - The last two calls now return `undefined`. 
    - A block body does not implicitly return its final expression.
    - Restore the explicit return statement.

- Create a zero-parameter arrow function.

    ```javascript
    const getTitle = () => 'Task Manager';
    console.log(getTitle());
    ```

    - Empty parentheses are required when there are no parameters.