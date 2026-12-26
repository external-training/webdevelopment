# Quiz 05 — Functions Returning Functions

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-05/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Follow the instructor through the two tasks.

- Before running each example, trace the function calls and predict the output.

## Tasks

1. Investigate a function that returns another function.

    ```javascript
    function makeFormatter(prefix) {
        return function (text) {
            return `${prefix}: ${text}`;
        };
    }

    const warning = makeFormatter('Warning');
    const info = makeFormatter('Info');

    console.log(warning('Deploy'));
    console.log(info('Review code'));
    ```

    - What does `makeFormatter()` return?
    - What does each `console.log()` statement produce?
    - Has `makeFormatter()` already finished when `warning()` is called?
    - Why is `prefix` still accessible?

2. Express a function factory using arrow functions.

    ```javascript
    const createFormatter = prefix => text =>
        `${prefix}: ${text}`;

    console.log(createFormatter('Done')('Deploy'));
    ```

    - Identify the outer and inner arrow function.
    - What does the first call return?
    - What does the second call return?
    - Predict the console output.
