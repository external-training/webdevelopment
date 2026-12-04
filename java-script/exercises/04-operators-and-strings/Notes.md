# 04 — Operators and Strings

## Starting point

- Open `http://localhost:5500/java-script/exercises/04-operators-and-strings/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.
- Calculate the remaining time and demonstrate arithmetic operators.

    ```javascript
    const remainingMinutes = estimatedMinutes - spentMinutes;
    console.log(remainingMinutes);
    console.log(7 / 2, 7 % 2, 2 ** 3);
    ```

    - Results: `30`, `3.5`, `1`, `8`.
        - Number division does not truncate to an integer.
        - `**` is exponentiation.

- Explain the Number type.
    - Uses IEEE 754 double-precision binary floating-point representation (64 bits), like Java’s `double`.
    - Integer and fractional numbers share the same type; there are no separate `byte`, `short`, `int`, `long`, `float` or `double` primitive types.
    - Includes special numeric values: `Infinity`, `-Infinity` and `NaN`.

- Demonstrate division by zero.

    ```javascript
    console.log(1 / 0);
    console.log(-1 / 0);
    console.log(0 / 0);
    console.log(typeof Infinity, typeof -Infinity, typeof NaN);
    ```

    - Results: `Infinity`, `-Infinity`, `NaN`; all three have type `number`.
    - `Infinity` and `-Infinity` represent positive and negative infinity, not finite numbers. They can also arise when a calculation exceeds the finite Number range.
    - `NaN` stands for Not-a-Number and represents an invalid numeric result, such as `0 / 0`.
    - Number division by zero does not throw an exception.

- Compare Number and BigInt division.

    ```javascript
    console.log(7 / 2);
    console.log(7n / 2n);
    ```

    - Results: `3.5`, `3n`.
    - BigInt division truncates toward zero; BigInt cannot represent fractional values.

- Temporarily mix Number and BigInt in an arithmetic expression.

    ```javascript
    console.log(7n + 2);
    ```

    - Reload → `TypeError`. Number and BigInt cannot be mixed directly in arithmetic operations.
    - Remove the temporary statement.

- Use assignment and comparison operators.

    ```javascript
    completedTasks += 1;
    completedTasks++;
    console.log(completedTasks);
    console.log(remainingMinutes > 0, spentMinutes >= estimatedMinutes);
    ```

    - Results: `4`, `true`, `false`.

- Compare expressions with and without parentheses.

    ```javascript
    console.log(10 + 20 / 2);
    console.log((10 + 20) / 2);
    console.log(2 ** 3 ** 2);
    console.log(2 ** (3 ** 2));
    console.log((2 ** 3) ** 2);
    ```

    - Results: `20`, `15`, `512`, `512`, `64`.
        - Exponentiation associates right-to-left; most arithmetic operators associate left-to-right.
        - Precedence and associativity determine grouping.
        - Use parentheses to express intent.

- Use a numeric separator in a longer number.

    ```javascript
    const budget = 1_000_000;
    console.log(budget);
    ```

    - Result: `1000000`; separators improve readability without changing the numeric value.
    - Introduced in ECMAScript 2021 (ES2021).
    - Can also be used in BigInt literals.

- Build an output string using concatenation.

    ```javascript
    const summary = taskTitle + ': ' + remainingMinutes + ' minutes left';
    console.log(summary);
    ```

    - With a string operand, `+` can concatenate.

- Create the same output using a template literal.

    ```javascript
    const summary2 = `${taskTitle}: ${remainingMinutes} minutes left`;
    console.log(summary2);
    ```

    - Introduced in ECMAScript 2015 (ES6).
    - Backticks delimit the string; `${...}` inserts a value or expression.

- Show a multiline template literal and an embedded expression.

    ```javascript
    console.log(`Task: ${taskTitle}
    Progress: ${(spentMinutes / estimatedMinutes) * 100}%
    Remaining: ${remainingMinutes} minutes`);
    ```

    - Line breaks and indentation inside the template literal are part of the string.

- Demonstrate frequently used string operations.

    ```javascript
    console.log(taskTitle.length);
    console.log(taskTitle.toUpperCase());
    console.log(taskTitle.includes('code'));
    console.log(taskTitle.startsWith('Review'));
    console.log(taskTitle.slice(0, 6));
    ```

    - Results: `11`, `REVIEW CODE`, `true`, `true`, `Review`.
    - `length` is a property; the other examples call methods.
    - `slice(0, 6)` extracts the part from index 0 up to (but excluding) index 6.
    - String operations do not mutate the original string.

- Compare the length of two strings.

    ```javascript
    console.log('A'.length);
    console.log('😀'.length);
    ```

    - Results: `1`, `2`.
    - Strings use UTF-16. `length` counts UTF-16 code units, not necessarily visible characters.
    - The emoji in this example occupies two code units.
