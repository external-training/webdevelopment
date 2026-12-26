# Exercise 03 — Execution Contexts

## Starting point

- Open `http://localhost:5500/java-script/exercises/03-execution-contexts/index.html` in your browser.

## Independent exercise

- Allow approximately 10–15 minutes for Tasks 1–4, followed by a brief discussion.
- Use the existing slides on the call stack, execution context state and script/function execution contexts as preparation.
- Help attendees locate the source file, breakpoint, Call Stack, Scope and Step Out controls if necessary.

## Discussion

- Task 1: `describeTask()` calls `remaining()` with the values of its `estimated` and `spent` parameters. Console output: `Review code: 30 minutes left`, `Deploy: 15 minutes left`.
- Task 2: At the breakpoint in `remaining()`, the Call Stack contains `remaining`, `describeTask` and the script frame (the exact UI label depends on the browser).
    - First invocation of `remaining()`: `estimated = 45`, `spent = 15`, `result = 30`.
    - Caller: `title = 'Review code'`, `estimated = 45`, `spent = 15`.
    - Selecting another stack frame changes the displayed bindings, not the call stack or execution position. Execution is paused; the caller remains suspended.
- Task 3: Step Out completes `remaining()`, removes its frame and resumes `describeTask()`. The stack follows LIFO. Resume to the second breakpoint if necessary.
- Task 4: Second invocation: `estimated = 20`, `spent = 5`, `result = 15`.
    - The function definition is the same. Each ordinary function invocation has its own execution context and binding state.
    - After resuming and completing the script, an empty stack indicates synchronous execution has completed, not that the browser runtime has stopped.
    - An execution context tracks the state needed to evaluate code, including lexical environment information and the position where evaluation resumes. The debugger is a useful representation, not a specification of physical memory layout.

## References (MDN)

- [Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
