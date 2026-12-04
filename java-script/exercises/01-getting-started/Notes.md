# 01 — Getting Started

## Starting point

- Open `http://localhost:5500/java-script/exercises/01-getting-started/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Explain where JavaScript runs.
    - Browser: JavaScript engine plus browser APIs.
    - Outside the browser: runtimes such as Node.js. The engine executes JavaScript; the runtime supplies environment-specific APIs.
    - JavaScript is a high-level, dynamically typed, multi-paradigm language.

- JAVASCRIPT IS NOT JAVA

- Open `index.html` and the empty `app.js` in the editor.
    - Open DevTools → Console.

- Add the following script tag inside the `head`, after the title.

    ```html
    <script defer src="app.js"></script>
    ```

    - `src` links the external script.

- Ask attendees what `defer` means.
    - The external script is downloaded while the HTML is being parsed.
    - The script executes after HTML parsing has finished.
    - Without `defer`, a conventional external script in the `head` can block HTML parsing.
    - Multiple deferred scripts execute in document order.
- Add the following line to `app.js` and reload the page.

    ```javascript
    console.log('Hello, JavaScript!');
    ```

    - Show the message in the Console.

- Add the following lines to `app.js`.

    ```javascript
    Math.PI = 3;
    console.log(Math.PI);
    ```

    - Ask attendees what they expect to happen.
    - Reload → JavaScript silently ignores the assignment.
    - No error is reported.

- Add the strict mode directive as the first line of `app.js`.

    ```javascript
    'use strict';
    ```

- Reload the page again.
    - The assignment now causes a `TypeError`.

- Explain the benefits of strict mode (introduced in ECMAScript 5 in 2009):
    - Turns certain silent failures into errors.
    - Helps detect programming mistakes earlier.
    - Makes JavaScript behavior more predictable.

- Remove both lines of the `Math.PI` experiment.
- Keep strict mode enabled in all following classic scripts.
