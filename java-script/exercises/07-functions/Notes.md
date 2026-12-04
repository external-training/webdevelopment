# 07 — Functions

## Starting point

- Open `http://localhost:5500/java-script/exercises/07-functions/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Declare a function that calculates the remaining time and call it.

    ```javascript
    function calculateRemaining(estimated, spent) {
        return estimated - spent;
    }

    console.log(calculateRemaining(estimatedMinutes, spentMinutes));
    ```

    - Result: `30`. Parameters have no declared types.
    - Arguments supply values at call time.

- Call the function with arguments of different types.

    ```javascript
    console.log(calculateRemaining('45', '15'));
    console.log(calculateRemaining(45, '15'));
    console.log(calculateRemaining(45, 'invalid'));
    ```

    - Results: `30`, `30`, `NaN`.
    - JavaScript does not enforce parameter types.
    - The subtraction operator performs numeric coercion.
    - Declaring a function does not guarantee that its arguments have the expected types.

- Call the function with a missing argument and with an extra argument.

    ```javascript
    console.log(calculateRemaining(45));
    console.log(calculateRemaining(45, 15, 99));
    ```

    - Results: `NaN`, `30`.
    - Parameters without corresponding arguments receive `undefined`.
    - Extra arguments are allowed.

- Replace the function declaration and add a default value of `5` to the `spent` parameter.

    ```javascript
    function calculateRemaining(estimated, spent = 5) {
        return estimated - spent;
    }
    ```

    - The previous call with one argument now returns `40`.

- Compare an explicit `undefined` argument with `0` and `null`.

    ```javascript
    console.log(calculateRemaining(45, undefined));
    console.log(calculateRemaining(45, 0));
    console.log(calculateRemaining(45, null));
    ```

    - Results: `40`, `45`, `45`.
    - Only `undefined` triggers the default.
    - `null` is coerced to zero by subtraction.

- Temporarily use an expression as the default value by replacing the function declaration.

    ```javascript
    function calculateRemaining(estimated, spent = estimated / 2) {
        return estimated - spent;
    }
    ```

    - Calls with `45` and no second argument or an explicit `undefined` now return `22.5`.
    - Default parameters can contain expressions that use earlier parameters.
    - Restore the default value of `5`.

- Temporarily put the return expression on the next line by replacing the function declaration.

    ```javascript
    function calculateRemaining(estimated, spent = 5) {
        return;
        estimated - spent;
    }
    ```

    - Reload → all calls to `calculateRemaining()` return `undefined`.
    - Automatic semicolon insertion places a semicolon after `return`.
    - The expression on the next line is not returned.
    - Restore `return estimated - spent;` on one line.

- Create a function expression and invoke the function through its binding.

    ```javascript
    const calculateHours = function (minutes) {
        return minutes / 60;
    };

    console.log(calculateHours(90));
    console.log(typeof calculateHours);
    ```

    - Results: `1.5`, `function`.
    - A function expression produces a function value.
    - The anonymous function is assigned to `calculateHours`.

- Assign the function value to another binding.

    ```javascript
    const convertToHours = calculateHours;
    console.log(convertToHours(120));
    console.log(typeof convertToHours);
    ```

    - Results: `2`, `function`.
    - Without parentheses, `calculateHours` refers to the function value itself.
    - With parentheses, `calculateHours()` invokes the function.
    - Functions can be assigned to variables.

- Show the result of a function without an explicit return.

    ```javascript
    function printTitle(title) {
        console.log(title);
    }

    console.log(printTitle('Review code'));
    ```

    - Prints `Review code`, then `undefined`.

- Compare declarations and expressions.
    - A declaration introduces a function binding.
    - An expression creates a function value.
    - For now, declare functions before calling them.
    - Hoisting will be covered in Part VI.
