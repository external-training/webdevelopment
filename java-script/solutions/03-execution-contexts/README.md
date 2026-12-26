# Solution 03 — Execution Contexts

## Starting point

The examples use the supplied `remaining()` and `describeTask()` functions from Exercise 03. Open `http://localhost:5500/java-script/exercises/03-execution-contexts/index.html` in your browser and open the developer tools. Use the Sources tab (Debugger in Firefox) to inspect execution state and the Console tab to inspect output.

## Task 1 — Inspecting nested function calls

The function `describeTask()` calls `remaining()` and passes the values of its `estimated` and `spent` parameters as arguments.

```javascript
function remaining(estimated, spent) {
    const result = estimated - spent;
    return result;
}

function describeTask(title, estimated, spent) {
    const minutes = remaining(estimated, spent);
    return `${title}: ${minutes} minutes left`;
}
```

Append the two function calls to `app.js`:

```javascript
console.log(describeTask('Review code', 45, 15));
console.log(describeTask('Deploy', 20, 5));
```

Output:

```text
Review code: 30 minutes left
Deploy: 15 minutes left
```

Each call to `describeTask()` invokes `remaining()`. The result of the inner function becomes the value of the local binding `minutes` in the outer function.

## Task 2 — Inspecting the first execution context

Set a breakpoint on the line `return result;` inside `remaining()` and reload the page.

An **execution context** tracks the state needed to evaluate JavaScript code, including information about its bindings and where execution resumes.

At the breakpoint, the Call Stack contains the following frames, from top to bottom:

```text
remaining()
describeTask()
script
```

The exact label of the script frame depends on the browser. The script calls `describeTask()`, which in turn calls `remaining()`. Execution pauses inside `remaining()` before its return statement.

Select each function frame in the Call Stack and inspect the Scope panel.

| Frame | Binding | Value |
|---|---|---|
| `remaining()` | `estimated` | `45` |
| | `spent` | `15` |
| | `result` | `30` |
| `describeTask()` | `title` | `'Review code'` |
| | `estimated` | `45` |
| | `spent` | `15` |

The caller's execution context is suspended while the called function runs. Its state remains available, allowing the debugger to display the caller's bindings even though execution has paused inside another function.

Selecting another frame changes the bindings displayed by the debugger. It does not change the order of the Call Stack or the actual execution position.

## Task 3 — Observing a function return

Select the top frame again and use **Step Out** to finish executing `remaining()`.

The function returns `30`. Its frame is removed from the Call Stack and execution returns to `describeTask()`. At this point, the stack has the following structure:

```text
describeTask()
script
```

The precise pause location may vary between browsers.

The Call Stack follows the **Last In, First Out (LIFO)** principle:

- A normal function call pushes a new execution context onto the stack.
- The caller is suspended while the called function executes.
- A normal return removes the top context and resumes the caller.

Resume execution until the breakpoint is reached for the second time. If the debugger has already reached the second invocation, inspect it directly instead of resuming again.

## Task 4 — Comparing the two invocations

Select the `remaining()` frame during the second invocation and compare its local bindings with those of the first invocation.

| Binding | First invocation | Second invocation |
|---|---:|---:|
| `estimated` | `45` | `20` |
| `spent` | `15` | `5` |
| `result` | `30` | `15` |

The function definition is identical in both cases. However, each ordinary function invocation creates its own execution context with its own parameter and local binding state.

Resume execution and remove the breakpoint. Both descriptions should now appear in the Console:

```text
Review code: 30 minutes left
Deploy: 15 minutes left
```

When the script finishes, its execution context is removed from the Call Stack. An empty stack means that this synchronous execution has completed, not that the browser runtime has stopped.

## Key takeaways

- A classic script has its own execution context.
- Each ordinary function invocation creates a separate execution context.
- The Call Stack tracks execution contexts in LIFO order.
- A suspended caller remains on the Call Stack until execution returns to it.
- The debugger allows you to inspect execution state and bindings without changing the execution order. Its stack frames are a useful representation of the execution model, not a specification of physical memory layout.

## Further reading

- [MDN – Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
