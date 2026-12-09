# 14 — Hoisting and the TDZ

## Starting point

- Open `http://localhost:5500/java-script/exercises/14-hoisting-and-tdz/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Read a `var` binding before its declaration.

    ```javascript
    console.log(legacy);
    var legacy = 10;
    console.log(legacy);
    ```

    - Results: `undefined`, `10`. The binding is created and initialized to `undefined` before execution; the assignment occurs at its original position.

- Temporarily append a `let` experiment.

    ```javascript
    console.log(modern);
    let modern = 20;
    ```

    - Reload → `ReferenceError`. The binding exists but is uninitialized from the start of its scope until the declaration executes (temporal dead zone). Remove both lines.

- Repeat with `const`.

    ```javascript
    console.log(limit);
    const limit = 30;
    ```

    - Reload → `ReferenceError`. Remove both lines.

- Compare `typeof` on an undeclared name with a name in the TDZ.

    ```javascript
    console.log(typeof workshopMissing);
    ```

    - Result: `undefined`.

- Temporarily append this comparison.

    ```javascript
    console.log(typeof pending);
    let pending = 1;
    ```

    - Reload → `ReferenceError`, even with `typeof`. Remove both lines.

- Call a function declaration before its source position.

    ```javascript
    console.log(double(5));
    function double(value) {
        return value * 2;
    }
    ```

    - Result: `10`. Function declarations are initialized with their function value before the code runs.

- Temporarily append a function expression using `var`.

    ```javascript
    console.log(triple(5));
    var triple = function (value) {
        return value * 3;
    };
    ```

    - Reload → `TypeError`: `triple` is initially `undefined`, not callable. Remove the snippet.

- Use a `const` function expression in its normal order.

    ```javascript
    const quadruple = function (value) {
        return value * 4;
    };
    console.log(quadruple(5));
    ```

    - Result: `15`. Moving the call before the declaration would cause a `ReferenceError` (TDZ). Hoisting is a description of initialization behavior, not literal movement of source code.

- Temporarily move `console.log(quadruple(5));` immediately before the `const quadruple` declaration.
    - Reload → `ReferenceError`, unlike the `var` function expression’s `TypeError`.
    - Restore the call after the declaration.

- Combine shadowing and the TDZ. Temporarily append:

    ```javascript
    const title = 'Global task';

    {
        console.log(title);
        const title = 'Block task';
    }
    ```

    - Predict the output, then reload → `ReferenceError`. The inner binding shadows the outer one even while uninitialized. Lookup does not skip it.
    - Remove the entire snippet.

- Demonstrate that the TDZ depends on execution time, not just source order.

    ```javascript
    function readValue() {
        return value;
    }

    const value = 42;
    console.log(readValue());
    ```

    - Result: `42`. The function body reads `value` only after initialization.

- Temporarily append a default-parameter TDZ example.

    ```javascript
    function calculate(first = second, second = 10) {
        return first + second;
    }

    calculate();
    ```

    - Reload → `ReferenceError`: parameters are initialized from left to right; `second` is not initialized when the first default expression is evaluated.
    - Remove the entire snippet.

## References (MDN)

- [let and TDZ](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
- [Function declarations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/function)
- [Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types)
- [Hoisting](https://developer.mozilla.org/en-US/docs/Glossary/Hoisting)
- [Default parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
