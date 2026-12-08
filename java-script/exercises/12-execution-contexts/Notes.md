# 12 — Execution Contexts

## Starting point

- Open `http://localhost:5500/java-script/exercises/12-execution-contexts/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Show the two supplied functions. Ask which one calls the other.
    - An engine parses and executes JavaScript; engines may interpret and JIT-compile code. The browser runtime also provides Web APIs.
    - An execution context tracks the state needed to execute code. 
    - A classic script has its own context; there is no implicit `main()` function.
    - An ordinary function invocation creates a new context.

- Call the outer function.

    ```javascript
    console.log(describeTask('Review code', 45, 15));
    ```

    - Result: `Review code: 30 minutes left`.

- Append a second call.

    ```javascript
    console.log(describeTask('Deploy', 20, 5));
    ```

    - Additional result: `Deploy: 15 minutes left`.

- In DevTools → Sources, set a breakpoint on `return result;` in `remaining()`, then reload.
    - Inspect Call Stack: `remaining`, `describeTask`, script (bottom).
    - Select each frame and inspect Scope: parameters and local bindings differ per invocation.
    - At the first call, `remaining` has `estimated = 45`, `spent = 15`, `result = 30`.
    - Select the top frame again. 
    - Step out twice; each completed function frame leaves the stack. 
    - Resume execution to stop at the second invocation.
    - Compare its bindings: `estimated = 20`, `spent = 5`, `result = 15`. 
    - The function definition is the same; the invocation state is different.
    - Resume execution. Both calls have now completed.
    - Remove the breakpoint.
    - The stack is LIFO. 
    - An empty stack means this synchronous execution is complete, not that the browser runtime has stopped.
    - Execution contexts also carry lexical environment information and.

- Show the arguments supplied to a regular function.

    ```javascript
    function inspectArguments(first) {
        console.log(first, arguments.length, arguments[1]);
        console.log(Array.isArray(arguments));
        first = 99;
        console.log(first, arguments[0]);
    }
    inspectArguments(10, 20);
    ```

    - Results: `10 2 20`, `false`, `99 10`.
    - `arguments` is array-like, not an array.
    - In strict mode, changing a parameter does not update the corresponding `arguments` entry.

- Temporarily append a recursive call without a stopping condition.

    ```javascript
    function recurse() {
        recurse();
    }

    recurse();
    ```

    - Reload → `RangeError: Maximum call stack size exceeded` in Chromium (Firefox reports `InternalError`).
    - Ordinary recursive calls accumulate contexts until the stack capacity is exhausted.
    - Remove the entire temporary snippet.

## References (MDN)

- [Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
- [arguments](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/arguments)
- [Too much recursion](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion)
