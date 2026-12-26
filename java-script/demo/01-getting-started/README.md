# Demo 01 — Getting Started with JavaScript

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/01-getting-started/README.md` in your browser.

- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Explain where JavaScript runs: browser engines within browser runtimes, and outside the browser in runtimes such as Node.js.
- Distinguish the engine (executes the language) from the runtime (provides environment-specific APIs).
- JavaScript is a high-level, dynamically typed, multi-paradigm language. JavaScript is not Java.

    ```javascript
    'use strict';

    console.log('Hello, JavaScript!');
    console.log(document.title);
    ```

    - Result: `Hello, JavaScript!`, `Getting Started with JavaScript` (the reference HTML title).
    - `document` is provided by the browser runtime, not by the JavaScript language.
- Run

    ```javascript
    node;
    console.log('Hello, JavaScript!');

    console.log(document.title);
    ```

    - Node does not provide the browser's `document` by default.
