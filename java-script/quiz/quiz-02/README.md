# Quiz 02 — Scope

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-02/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Follow the instructor through the three tasks.

- Before running an example, trace the accessed bindings and predict the output. 

## Tasks

1. Investigate variable shadowing.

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

    - Identify the scope to which each declaration belongs.
    - Trace the three accesses to `title`. Which declaration supplies each value?
    - Does declaring a new binding named `title` modify either of the enclosing bindings?

2. Compare block scope and function scope.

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

    - Which declaration belongs to the block and which belongs to the function?
    - Why is `legacy` accessible after the block has completed?
    - Predict what would happen if the function tried to read `modern` after the block instead. If you test this, remove the temporary statement after observing the error.
    - Can code outside the function access `legacy`?

3. Investigate lexical scope and the call site.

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

    - Trace the calls to `caller()` and `readTitle()`.
    - Which scope does the engine search first when resolving `title` inside `readTitle()`?
    - Which enclosing scope is searched next?
    - Explain whether `readTitle()` accesses the global binding or the binding local to `caller()`.
    - Compare the lexical scope chain of `readTitle()` with the call stack at the moment it runs.
