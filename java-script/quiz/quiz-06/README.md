# Quiz 06 — Closures and Loop Variables

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-06/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Follow the instructor through the two tasks.

- Before running each example, trace the function calls and predict the output.

## Tasks

1. Investigate closures created in a loop using `var`.

    ```javascript
    const legacyReaders = [];
    for (var i = 0; i < 3; i++) {
        legacyReaders.push(() => i);
    }

    for (const read of legacyReaders) {
        console.log(read());
    }
    ```

    - Predict the output.
    - How many bindings named `i` are shared by the three functions?

2. Compare the result when using let.

    ```javascript
    const readers = [];
    for (let index = 0; index < 3; index++) {
        readers.push(() => index);
    }

    for (const read of readers) {
        console.log(read());
    }
    ```

    - Predict the output.
    - How many bindings named `index` are created?
    - Explain why the results differ.
