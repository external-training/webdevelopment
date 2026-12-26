# 20 — Closures

## Starting point

- Open `http://localhost:5500/java-script/exercises/20-closures/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Create a function that returns a counter function.

    ```javascript
    function createCounter() {
        let count = 0;
        return function () {
            count++;
            return count;
        };
    }
    const first = createCounter();
    const second = createCounter();
    console.log(first(), first(), second(), first());
    ```

    - Results: `1 2 1 3`. The returned function retains access to its lexical environment after the outer invocation returns. Each invocation has its own count binding.
    - A closure is a function together with access to the lexical environment in which it was created. Closures are created when functions are created, not only when they are returned.

- Demonstrate that closures retain bindings rather than snapshots.

    ```javascript
    let title = 'Review code';
    const readTitle = () => title;
    title = 'Deploy';
    console.log(readTitle());
    ```

    - Result: Deploy. The function reads the current value of the captured binding.

- Compare `var` and `let` in a loop that creates functions.

    ```javascript
    const legacyReaders = [];
    for (var i = 0; i < 3; i++) {
        legacyReaders.push(() => i);
    }
    for (const read of legacyReaders) {
        console.log(read());
    }
    const readers = [];
    for (let index = 0; index < 3; index++) {
        readers.push(() => index);
    }
    for (const read of readers) {
        console.log(read());
    }
    ```

    - Results: `3 3 3`, then `0 1 2`. The `var` closures share one binding; `let` creates a separate binding per iteration.

- Briefly demonstrate an immediately invoked function expression (IIFE).

    ```javascript
    (function () {
        const message = 'Private to this invocation';
        console.log(message);
    })();
    ```

    - The function expression is invoked immediately. IIFEs historically provided private scope; block scope and modules often replace this use today.

## References (MDN)

- [Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)
- [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
