# 02 — Values and Data Types

## Starting point

- Open `http://localhost:5500/java-script/exercises/02-values-and-data-types/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Explain the two categories of JavaScript values.
    - Primitive values: seven primitive data types.
    - Objects: non-primitive values (introduced later).

- Log some literal values. Explain that `console.log()` can print several values.

    ```javascript
    console.log(42, 3.5, 'JavaScript', true, false);
    ```

    - A literal represents a value.
    - JavaScript has no separate `int` and `double` primitive types.

- Use `typeof` (unary operator) to inspect the types of these values.

    ```javascript
    console.log(typeof 42, typeof 3.5);
    console.log(typeof 'JavaScript', typeof true);
    ```

    - Both numeric literals are `number`.
    - The others are `string` and `boolean`.
    - `typeof` returns a string.

- Show that JavaScript has no separate `char` type.

    ```javascript
    console.log(typeof 'A');
    console.log(typeof "A");
    ```

    - Both single and double quotes delimit string literals.
    - A single character is also a string.

- Declare a variable using `let`.
    - Assign values of different types to it.

    ```javascript
    let value = 42;
    console.log(value, typeof value);

    value = '42';
    console.log(value, typeof value);
    ```

    - Values have types
    - A variable does not have a fixed declared type.
    - The same variable can hold a number, a string and a boolean.
    - `let` declares a variable that can be reassigned.

- Declare a variable without an initial value and compare it with an explicitly absent value.

    ```javascript
    let missingValue;
    console.log(missingValue, typeof missingValue);

    missingValue = null;
    console.log(missingValue, typeof missingValue);
    ```

    - `undefined`: commonly represents a missing or uninitialized value. Here, no value has been assigned explicitly.
    - `null`: typically represents an intentionally absent value.
    - Both are primitive values.

- `typeof null` returns the string `object` for historical reasons.
    - It is a bug dating back to the first implementation of JavaScript in 1995.
    - JavaScript values were internally represented using a combination of two things:
        - A type tag identifying the data type.
        - The actual value.
    - The type tag for objects was `0`.
    - The value null was represented as a null pointer, with all bits set to zero.
    - `typeof` mistakenly identified `null` as an object because its type tag was also `0`.
    - This behavior is retained for backward compatibility. `null` is not an object.

- Demonstrate why BigInt is needed.

    ```javascript
    console.log(9007199254740991);
    console.log(9007199254740992);
    console.log(9007199254740993);
    ```

    - Results: `9007199254740991`, `9007199254740992`, `9007199254740992`.
    - The maximum safe integer of the `number` type is 2⁵³ − 1.
    - Beyond this limit, not every integer can be represented exactly.

- Show the BigInt type.

    ```javascript
    let largeNumber = 9007199254740993n;

    console.log(largeNumber, typeof largeNumber);
    ```

    - Introduced in ECMAScript 2020 (ES2020).
    - BigInt represents integers without the Number safe-integer limit.
        - The `n` suffix creates a BigInt literal.

- Summarize the seven primitive types.
    - `number`, `string`, `boolean`, `undefined`, `null`, `symbol`, `bigint`.
