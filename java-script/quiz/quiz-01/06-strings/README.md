# Quiz 01 — Group F — Strings and Template Literals 

## Learning objectives

- Combine strings using concatenation.
- Generate formatted output using template literals.
- Use frequently needed string properties and methods.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-01/06-strings/README.md` in your browser.

- Start the demo with the help of the `./start-quiz.sh` in the current working directory.

- Open `app.js` in your editor.

- The following variables are already defined:

    ```javascript
    const taskTitle = 'Review code';
    const estimatedMinutes = 45;
    const spentMinutes = 15;
    const remainingMinutes = 30;
    ```

## Presentation assignment

You have 20–30 minutes to prepare a short presentation about
working with strings in JavaScript.

Prepare JavaScript code examples that demonstrate string
concatenation, template literals and frequently used string
properties and methods.

Use the following topics and code examples to prepare your presentation.
Demonstrate the JavaScript code in your editor and show its output in the
Node.js REPL console. No additional presentation slides are required.

No additional presentation slides are required.

## Tasks

### 1. String concatenation

JavaScript provides the `+` operator to combine strings. 

- Use the existing variables to generate the following output using string concatenation:

    ```text
    Review code: 30 minutes left
    ```

    - Explain how `+` can be used to combine multiple values into a single string.

### 2. Template literals

A template literal uses backticks and can contain placeholders using the syntax `${expression}`.

- Demonstrate how to generate the same output as in the previous example using a template literal:

    ```javascript
    console.log(`Task: ${taskTitle}`);
    ```

    ```text
    Review code: 30 minutes left
    ```

- Also demonstrate how to generate the following multiline output using a single template literal:

    ```text
    Task: Review code
    Estimated: 45 minutes
    Spent: 15 minutes
    Remaining: 30 minutes
    ```

- Explain:
    - The syntax of template literals.
    - How to embed variables.
    - How to embed expressions.
    - How to create multiline strings.
    - How template literals improve readability compared to
    string concatenation.

- Include an expression inside a placeholder that calculates the remaining time directly from `estimatedMinutes` and `spentMinutes`.

### 3. String properties and methods

- Prepare code examples using the existing `taskTitle` value to demonstrate the following property and methods:

| Property or method | Demonstration |
| --- | --- |
| `length` | Determine the length of the string. |
| `toUpperCase()` | Convert the title to uppercase. |
| `toLowerCase()` | Convert the title to lowercase. |
| `includes()` | Determine whether the title contains `'code'`. |

- Show the results in the browser console and explain the purpose of each property or method.

### 4. String length

- Include the following code in your presentation:

```javascript
console.log('A'.length);
console.log('😀'.length);
```

- Show the results in the browser console and explain whether `length` always corresponds to the number of visible characters.

## References

- [String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)
- [Template literals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals)
- [Addition operator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Addition)
- [String: length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length)

## Solution

[Strings and Template Literals - Solution](./solution/README.md)