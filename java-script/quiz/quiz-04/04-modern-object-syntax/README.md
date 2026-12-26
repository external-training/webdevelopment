# Quiz 04 — Group D — Modern Object Syntax

## Learning objectives

- Use property shorthand, computed property names and method shorthand.
- Choose nullish coalescing and optional chaining to handle missing values.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-04/04-modern-object-syntax/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Open `app.js` in your editor.

## Presentation assignment

You have up to 15 minutes to prepare a short presentation about modern object literal syntax and handling missing values.

Use the following topics and code examples to prepare your presentation. Demonstrate the JavaScript code in your editor and show its output in the Node.js REPL console.

No additional presentation slides are required.

## Tasks

### 1. Object literal syntax

Object literals support shorthand for variables with matching property names, expressions as property names and concise method definitions.

- Execute the following code and inspect its output:

    ```javascript
    const task = {
        title,
        minutes,
        [property]: 'high',
        format(duration) {
            return `${duration} min`;
        }
    };

    console.log(task);
    console.log(task.format(45));
    ```

- Use this example to explain:
    - Rewrite the shorthand properties and method using their longer forms.
    - Explain how the computed property name is evaluated.
    - Identify the resulting property names and method output.

### 2. Nullish coalescing

The logical OR operator selects its fallback for falsy values. Nullish coalescing (`??`) selects a fallback only for `null` or `undefined`.

- Execute the following code and inspect its output:

    ```javascript
    console.log(minutes || 30, minutes ?? 30);
    console.log('' || 'Unknown', '' ?? 'Unknown');
    console.log(null ?? 30, undefined ?? 30);
    ```

- Use this example to explain:
    - Predict and compare the results for zero and the empty string.
    - Explain precisely when the right-hand operand of `??` is evaluated.

### 3. Optional chaining

Optional chaining (`?.`) guards a property access or call when its base value is nullish.

- Execute the following code and inspect its output:

    ```javascript
    console.log(task.assignee?.name);
    console.log(task.assignee?.name ?? 'Unassigned');
    console.log(task.finish?.());
    ```

- Use this example to explain:
    - Explain each result and compare it with an unguarded nested property access.
    - Explain the relationship between optional chaining and nullish coalescing.

### Optional — Inspecting object properties

- Inspect `Object.keys(task)`, `Object.values(task)` and `Object.entries(task)`. Compare their results.

## References

- [Object initializer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer)
- [Nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)
- [Optional chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)

## Solution

[Modern Object Syntax - Solution](./solution/README.md)
