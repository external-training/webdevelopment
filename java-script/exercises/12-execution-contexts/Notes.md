# 12 — Execution Contexts

## Starting point

- Open `http://localhost:5500/java-script/exercises/12-execution-contexts/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Show the two supplied functions. Ask which one calls the other.
    - An engine parses and executes JavaScript; engines may interpret and JIT-compile code. The browser runtime also provides Web APIs.
    - An execution context tracks the state needed to execute code
    - A function invocation creates a new context.

- Call the outer function.

    ```javascript
    console.log(describeTask('Review code', 45, 15));
    ```

    - Result: `Review code: 30 minutes left`.

- In DevTools → Sources, set a breakpoint on `return result;` in `remaining()`, then reload.
    - Inspect Call Stack: `remaining`, `describeTask`, script (bottom).
    - Select each frame and inspect Scope: parameters and local bindings differ per invocation.
    - Step out twice; each completed function frame leaves the stack.
    - Remove the breakpoint.
    - The stack is LIFO. 
    - Execution contexts also carry lexical environment information and, where applicable, `this`. 

- Show the arguments supplied to a regular function.

    ```javascript
    function inspectArguments(first) {
        console.log(first, arguments.length, arguments[1]);
        console.log(Array.isArray(arguments));
    }
    inspectArguments(10, 20);
    ```

    - Results: `10 2 20`, `false`. 
    - `arguments` is array-like, not an array.
    - In strict mode, changing a parameter does not update the corresponding `arguments` entry.

## References (MDN)

- [Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
- [arguments](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments)
