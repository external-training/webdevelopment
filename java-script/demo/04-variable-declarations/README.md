# Demo 04 — Variable Declarations with let and const

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/04-variable-declarations/README.md` in your browser.

- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Explain primitive immutability independently of the declaration keyword.

    ```javascript
    'use strict';

    let taskTitle = 'Review code';
    console.log(taskTitle[0]);
    ```

    - Result: `R`. 
    
- Temporarily append:

    ```javascript
    taskTitle[0] = 'r';
    ```

    - Reload → `TypeError`. Remove the assignment. 
    - `let` permits reassignment, not mutation of a primitive value.

- Append:

    ```javascript
    taskTitle = taskTitle.toLowerCase();
    console.log(taskTitle);
    ```

    - Result: `review code`. 
    - The method returns a new string value; 
    - reassignment changes the binding. 
    - All seven primitive types are immutable.

- Introduce the legacy declaration `var`:

    ```javascript
    var legacyCount = 1;
    var legacyCount = 2;
    console.log(legacyCount);
    ```

    - Result: `2`. 
    - Contrast with the same-scope `let`/`const` redeclaration errors demonstrated by the group.

- Use `const` by default and `let` when reassignment is needed; 
- Avoid `var` in new code.

- Reference: [JavaScript data types and data structures — Primitive values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures#primitive_values)
- Reference: [var](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var)
