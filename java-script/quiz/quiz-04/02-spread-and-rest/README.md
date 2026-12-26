# Quiz 04 — Group B — Spread and Rest

## Learning objectives

- Expand iterable values and object properties.
- Collect remaining values and receive variable numbers of arguments.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-04/02-spread-and-rest/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Open `app.js` in your editor.

## Presentation assignment

You have up to 15 minutes to prepare a short presentation about spread syntax and rest parameters in JavaScript.

Use the following topics and code examples to prepare your presentation. Demonstrate the JavaScript code in your editor and show its output in the Node.js REPL console.

No additional presentation slides are required.

## Tasks

### 1. Spread in arrays and function calls

Spread syntax expands iterable values into individual array elements or function arguments.

- Execute the following code and inspect its output:

    ```javascript
    const all = [...planned, 'Deploy'];
    console.log(all, planned);
    console.log(Math.max(...[10, 45, 30]));
    ```

- Use this example to explain:
    - Compare the original and new array. Does spreading change planned?
    - Explain how the three numbers are supplied to `Math.max()`.

### 2. Spread in object literals

Object spread copies own enumerable properties into a new object; the source itself need not be iterable.

- Execute the following code and inspect its output:

    ```javascript
    console.log({ ...task, minutes: 60 });
    console.log({ minutes: 60, ...task });
    console.log(task);
    ```

- Use this example to explain:
    - Compare the minutes property in all three outputs.
    - Explain why the order of properties matters and whether task changes.

### 3. Rest parameters

A rest parameter collects the arguments that are not assigned to earlier named parameters.

- Execute the following code and inspect its output:

    ```javascript
    function total(label, ...values) {
        let sum = 0;
        for (const value of values) {
            sum += value;
        }
        return `${label}: ${sum}`;
    }

    console.log(total('Minutes', 10, 20, 30));
    console.log(total('Minutes'));
    ```

- Use this example to explain:
    - Explain which arguments are collected into values for each call.
    - Explain where a rest parameter must appear and how rest differs from spread.

### Optional — Rest in destructuring

- Compare `const [first, ...others] = all;` with `const { title, ...details } = task;`. Explain what the rest patterns collect.

## References

- [Spread syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)
- [Rest parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters)

## Solution

[Spread and Rest - Solution](./solution/README.md)
