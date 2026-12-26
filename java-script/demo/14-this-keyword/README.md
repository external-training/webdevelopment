# Demo 14 — The this Keyword

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/14-this-keyword/README.md` in your browser.


- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Inspect `this` at the top level and in a regular function.

    ```javascript
    console.log(this === globalThis); // true
    function inspectThis() {
        console.log(this); // undefined
    }
    inspectThis();
    ```

    - Results in a Node.js REPL in strict mode: `true`, `undefined`. 
    - Strict mode does not change top-level classic-script `this`. 
    - A plain strict function call has no receiver.

- Temporarily remove the opening `'use strict';` directive, save and reload.
    - Top-level comparison still logs `true`
    - The plain call to `inspectThis()` now logs the global object.
    - Restore `'use strict';`, save and reload
    - The plain call again logs `undefined`.

- Call the supplied method and borrow it for a second object.

    ```javascript
    console.log(task.describe()); // Review code
    const otherTask = { title: 'Deploy', describe: task.describe };
    console.log(otherTask.describe()); // Deploy
    ```

    - Regular function `this` is determined by the call, not by the object in which the function was originally stored. 
    - In `task.describe()`, `task` is the receiver.

- Detach the method and temporarily call it.

    ```javascript
    const detached = task.describe;
    console.log(detached());
    ```

    - Reload → `TypeError` because `this` is `undefined`. 
    
- Remove both lines.

- Compare a regular nested function with an arrow function.

    ```javascript
    task.inspect = function () {
        function regular() {
            return this;
        }
        const arrow = () => this;
        console.log(regular(), arrow() === task); // undefined true
    };
    task.inspect();
    ```

    - Arrow functions have no own `this`.
    - They use the surrounding lexical `this`.

- Demonstrate why arrows are usually unsuitable for receiver-dependent methods.

    ```javascript
    const arrowMethod = () => this;
    task.arrowMethod = arrowMethod;

    console.log(task.arrowMethod() === globalThis); // true
    ```

    - Calling an arrow as a method does not bind it to that object.

- Compare access to `arguments`.

    ```javascript
    function outer(value) {
        const read = () => arguments[0];
        return read(99);
    }
    console.log(outer(42)); // 42
    ```

    - Arrows have no own `arguments`.
    - This arrow reads the enclosing regular function’s arguments. 
    - Regular functions and arrow functions are not interchangeable.

## References (MDN)

- [this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)
- [Arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
