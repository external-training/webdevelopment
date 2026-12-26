# Quiz 04 — Group A — Destructuring

## Learning objectives

- Extract elements from arrays and properties from objects.
- Use aliases, default values and destructured parameters.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-04/01-destructuring/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Open `app.js` in your editor.

## Presentation assignment

You have up to 15 minutes to prepare a short presentation about destructuring arrays, objects and function parameters.

Use the following topics and code examples to prepare your presentation. Demonstrate the JavaScript code in your editor and show its output in the Node.js REPL console.

No additional presentation slides are required.

## Tasks

### 1. Array destructuring

Array destructuring extracts values from an iterable according to their position. Empty positions in the pattern can skip values.

- Execute the following code and inspect its output:

    ```javascript
    const [first, , third] = titles;
    console.log(first, third);

    const [only, missing = 'Unassigned'] = ['Review'];
    console.log(only, missing);
    ```

- Use this example to explain:
    - Which values are assigned to `first` and `third`? How is the second value skipped?
    - Explain when the default value is used and whether the original array changes.

### 2. Object destructuring

An object pattern selects properties by name, and a colon lets you introduce a binding with a different name.

- Execute the following code and inspect its output:

    ```javascript
    const { minutes: duration, title, completed = false } = task;
    console.log(title, duration, completed);

    const { value: missingValue = 30 } = {};
    const { value: undefinedValue = 30 } = { value: undefined };
    const { value: nullValue = 30 } = { value: null };
    console.log(missingValue, undefinedValue, nullValue);
    ```

- Use this example to explain:
    - Identify the property names and the newly created bindings.
    - Explain why the order of properties does not matter here.
    - Compare the three default-value examples.

### 3. Destructuring a function parameter

A function parameter can use an object pattern instead of a single parameter name.

- Execute the following code and inspect its output:

    ```javascript
    function describe({ title, minutes = 30 }) {
        return `${title}: ${minutes} min`;
    }

    console.log(describe(task));
    console.log(describe({ title: 'Deploy' }));
    ```

- Use this example to explain:
    - Explain which bindings are created when each call is made.
    - Predict the two outputs and identify where the default applies.

## References

- [Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring)

## Solution

[Destructuring - Solution](./solution/README.md)
