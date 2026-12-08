# 13 — Scope

## Starting point

- Open `http://localhost:5500/java-script/exercises/13-scope/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Add a function with a local binding and a nested block.

    ```javascript
    function showScope() {
        const title = 'Local task';
        if (true) {
            const title = 'Block task';
            console.log(title);
        }
        console.log(title);
    }
    showScope();
    console.log(title);
    ```

    - Results: Block task, Local task, Global task.
        - Inner declarations shadow outer ones.
        - `let` and `const` are block-scoped.

- Compare `var` and `let` inside a block.

    ```javascript
    function compareDeclarations() {
        if (true) {
            var legacy = 10;
            let modern = 20;
            console.log(modern);
        }
        console.log(legacy);
    }
    compareDeclarations();
    ```

    - Results: `20`, `10`.
    - `var` is function-scoped here, not block-scoped.

- Temporarily insert `console.log(modern);` inside `compareDeclarations()`, immediately after `console.log(legacy);`.
    - Reload → the function logs `20`, `10`, then throws `ReferenceError`: the block-scoped binding is not available here.
    - Remove the inserted statement.

- Temporarily append this statement.

    ```javascript
    console.log(legacy);
    ```

    - Reload → `ReferenceError`: the function-local binding is not available outside its function.
    - Remove the statement.

- Demonstrate lookup through enclosing scopes.

    ```javascript
    const course = 'JavaScript';

    function outer() {
        const topic = 'Scope';

        function inner() {
            const detail = 'Lexical scope';
            console.log(course);
            console.log(topic);
            console.log(detail);
        }

        inner();
    }

    outer();
    ```

    - Results: JavaScript, Scope, Lexical scope.
    - Lookup begins locally and continues outward until a binding is found.
    - Temporarily insert `console.log(detail);` inside `outer()`, immediately after `inner();`.
        - Reload → `ReferenceError`: an outer scope cannot access an inner function’s local binding.
        - Remove the inserted statement.

- Demonstrate lexical lookup, not lookup in the caller.

    ```javascript
    function readTitle() {
        return title;
    }
    function caller() {
        const title = 'Caller task';
        return readTitle();
    }
    console.log(caller());
    ```

    - Result: Global task. The scope chain is determined by where functions are defined, not where they are called.

## References (MDN)

- [Grammar and types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types)
- [Scope](https://developer.mozilla.org/en-US/docs/Glossary/Scope)
- [Closures: lexical scoping](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures#lexical_scoping)
