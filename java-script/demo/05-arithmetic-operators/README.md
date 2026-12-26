# Demo 05 — Arithmetic Operations

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/05-arithmetic-operators/README.md` in your browser.

- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Show the special Number values and division by zero:
    - `Infinity`, `-Infinity`, `NaN`; all three are `number`. 
    - Number division by zero does not throw. 
    - Infinity can also result from overflow. 
    - NaN represents an invalid numerical result, not a magnitude.

    ```javascript
    'use strict';

    console.log(1 / 0); // Infinity
    console.log(-1 / 0); // -Infinity
    console.log(0 / 0); // NaN
    console.log(typeof Infinity, typeof -Infinity, typeof NaN);
    ```

- Temporarily append `console.log(1n / 0n);` → `RangeError`. Remove it afterwards.

- Append the remaining operators and numeric syntax from the original exercise:

    ```javascript
    console.log(2 ** 3);

    const estimatedMinutes = 45;
    const spentMinutes = 15;
    const remainingMinutes = estimatedMinutes - spentMinutes;
    console.log(remainingMinutes > 0, spentMinutes >= estimatedMinutes); // true false

    let completedTasks = 2;
    completedTasks += 1;
    completedTasks++;
    console.log(completedTasks); // 4

    console.log(10 + 20 / 2); // 20
    console.log((10 + 20) / 2); // 15
    console.log(2 ** 3 ** 2); // 2^9 = 512
    console.log(2 ** (3 ** 2)); // 2^9 = 512
    console.log((2 ** 3) ** 2); // 64

    const budget = 1_000_000;
    const identifier = 9_223_372_036_854_775_807n;
    console.log(budget, identifier); // 1000000 9223372036854775807n
    ```

    - Exponentiation is right-associative.
    - Precedence and associativity determine grouping; 
    - use parentheses to express intent.
    
- Numeric separators improve readability without changing the value (ES2021).

- Reference: [Expressions and operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators)
- Reference: [Operator precedence](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence)
- Reference: [Lexical grammar — Numeric literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#numeric_literals)
