# Demo 02 — Values and Data Types

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/02-values-and-data-types/README.md` in your browser.

- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Explain the two categories: 
    - primitive values and 
    - objects. Objects follow later.
- `undefined` commonly represents a missing value
    - after a `let` declaration without an initializer, the binding contains `undefined`.
- `null` typically represents an intentionally absent value. 
    - Both are primitive values.

    ```javascript
    'use strict';

    let selectedTask;
    console.log(selectedTask, typeof selectedTask); // undefined undefined

    selectedTask = null;
    console.log(selectedTask, typeof selectedTask); // null object
    ```

- Historical explanation of `typeof null`: 
    - In the first JavaScript engine, values were stored as 32-bit units.
        -  The lowest bits served as a type tag. ⁠ 
        - The tag for objects was 000 (all zeros). ⁠
    - Null pointer: was represented as the null pointer — literally 0x00, all zero bits.
    - So when typeof read its type tag, it saw 000 and returned "object". ⁠
    - This behaviour survives for compatibility; it does not make `null` an object. 
    - This is historical implementation detail, not a requirement for today's engine memory layout.

- Reference: [typeof — typeof null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof#typeof_null)
- Reference: [JavaScript data types and data structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures)
