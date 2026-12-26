# Exercise 04 — Closures

## Learning objectives

- Create a function that returns another function.
- Use closures to retain and modify local bindings.
- Compare independent closures and observe changes to captured bindings.

## Starting point

- Open `app.js` in the current exercise directory.
- Open a terminal in the same directory and run `bash ./start-demo.sh`.
- Complete the tasks individually. 
- Use the Node.js REPL console to inspect the results and prepare to explain your observations.

## Tasks

1. Implement a function named `createCounter()`.
    - Inside the function, declare a local binding named `count` and initialize it to `0`.
    - Return a function that increments `count` by one and returns its updated value.
    - Call `createCounter()` and assign its result to a binding named `counter`.
    - Invoke the returned function twice and inspect both results. 
    - Why can it still access `count` after the outer function has returned?

2. Create and compare two independent counters.

    ```javascript
    const first = createCounter();
    const second = createCounter();
    console.log(first(), first(), second(), first());
    ```

    - Predict the four values before running the code.
    - How many independent `count` bindings exist for these two counters?
    - Explain why updating one counter does not affect the other.

3. Extend the factory with a default parameter.
    - Refactor the original `createCounter()` function so that it takes a parameter named `start` with a default value of `0`.
    - Initialize the local `count` binding with `start` instead of a fixed value.
    - Save and restart the Node.js REPL console if you need to replace a declaration in `app.js`. 
    - Re-run Tasks 1 and 2, then append:

    ```javascript
    const fromTen = createCounter(10);
    const fromZero = createCounter();

    console.log(fromTen(), fromZero(), fromTen());
    ```

    - Predict and inspect the output. 
    - Verify that starting values and subsequent calls remain independent.

4. Investigate how a closure accesses a captured binding.

    ```javascript
    let title = 'Review code';
    const readTitle = () => title;

    title = 'Deploy';
    console.log(readTitle());
    ```

    - Predict the output.
    - Does the function capture a fixed copy of the value or access the binding itself?

**Reference solution:** `../../solutions/04-closures/`.
