# Quiz 01 — Group A — Getting Started with JavaScript

## Learning objectives

- Connect JavaScript to an HTML document.
- Use Node.js REPL
- Understand the purpose of strict mode.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-01/01-getting-started/README.md` in your browser.

- Open `app.js` and `index.html` in your editor.

- Open `index.html` in your browser.

## Presentation assignment

You have 20–30 minutes to prepare a short presentation about getting started
with JavaScript in the browser.

Use the following topics and code examples to prepare your presentation.
Demonstrate the JavaScript code in your editor and show its output in the
browser console. No additional presentation slides are required.

No additional presentation slides are required.

## Tasks


### 1. Connecting JavaScript to an HTML document

- Add the following element inside the `head` of `index.html`:

    ```html
    <script defer src="app.js"></script>
    ```

Explain:

- The purpose of the `defer` attribute.
- What happens when an external classic script in the document head does not use `defer`.
- In which order multiple deferred scripts are executed.

### 2. Executing JavaScript code

- Add the following statement to `app.js`:

    ```javascript
    console.log('Hello, JavaScript!');
    ```

- Demonstrate how to execute JavaScript by loading or refreshing the HTML document and show where the output appears.

### 3. Strict mode

- Demonstrate this code without strict mode:

    ```javascript
    Math.PI = 3;
    console.log(Math.PI);
    ```

- Enable strict mode by adding the following directive at the beginning of `app.js`:

    ```javascript
    'use strict';
    ```

- Demonstrate the same code again and explain:
    - How the behaviour changes when strict mode is enabled.
    - Why strict mode is useful.
    - How strict mode can be enabled.

- Remove the two temporary `Math.PI` statements afterwards, but keep strict mode enabled.

## References

- [The script element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script)
- [console.log()](https://developer.mozilla.org/en-US/docs/Web/API/console/log_static)
- [Strict mode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode)

## Solution

[Getting Started with JavaScript - Solution](./solution/README.md)