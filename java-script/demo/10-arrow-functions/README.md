# Demo 10 — Arrow Functions

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/10-arrow-functions/README.md` in your browser.

- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Inspect the contents of the `app.js` file.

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

    - Parentheses are required for multiple parameters and default values. 
    - Explicit `return` is required with a block body.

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