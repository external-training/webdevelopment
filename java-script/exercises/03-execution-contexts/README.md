# Exercise 03 — Execution Contexts

## Learning objectives

- Investigate script and function execution contexts using the browser debugger.
- Identify the active execution context and inspect the state of a suspended caller.
- Compare parameters and local bindings across different invocations of the same function.
- Observe how function frames enter and leave the call stack.

## Starting point

- Open `http://localhost:5500/java-script/exercises/03-execution-contexts/index.html` in your browser.
- Open `app.js` in your editor. It contains two predefined functions: `remaining()` and `describeTask()`.
- Open the browser's developer tools. Use the Sources tab to inspect code and execution state, and the Console tab to inspect output. 
- Save `app.js` and reload the page after making changes.

## Tasks

1. Inspect the two functions in `app.js`.
    - Which function calls the other? Which values are passed as arguments?
    - Add the following calls to `describeTask()`.

    ```javascript
    console.log(describeTask('Review code', 45, 15));
    console.log(describeTask('Deploy', 20, 5));
    ```

    - Reload the page and check the console output.

2. Investigate the execution contexts of the first invocation.
    - In DevTools, open Sources, locate `app.js` and set a breakpoint by clicking the line number of `return result;` inside `remaining()`.
    - Reload the page. Execution pauses before the return statement.
    - Inspect the Call Stack. Which function is at the top? 
    - In which order were the functions called?
    - Select the top frame, `remaining()`. 
    - In the Scope panel, expand Local and record the values of `estimated`, `spent` and `result`.
    - Select the `describeTask()` frame and record the values of its three parameters in the Scope panel. 
    - Does selecting another frame change the order of the Call Stack?

    Hint: The top frame represents the execution context at which execution paused. The caller is suspended until the called function returns, so its execution state is still available in the debugger.

3. Observe what happens when a function returns.
    - Select the top frame again and use Step Out to finish `remaining()`.
    - Inspect the Call Stack. 
    - Which function frame has disappeared? 
    - Which function is now at the top?
    - Resume execution until the breakpoint is reached for the second time. If the debugger has already reached the second invocation, inspect it directly instead of resuming again.

4. Compare the execution contexts of the two invocations.
    - Record the values of `estimated`, `spent` and `result` in the second invocation of `remaining()`.
    - Compare the values with the first invocation. 
    - Is the function definition the same? 
    - What differs in the execution state?
    - Resume execution and remove the breakpoint.

**Reference solution:** `../../solutions/03-execution-contexts/`.
