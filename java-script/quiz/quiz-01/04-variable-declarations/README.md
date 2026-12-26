# Quiz 01 — Group D — Variable Declarations with let and const

## Learning objectives

- Declare variables using `let` and `const`.
- Understand declaration, initialization and reassignment.
- Understand JavaScript’s dynamic typing.
- Understand the restrictions of `let` and `const`.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-01/04-variable-declarations/README.md` in your browser.

- Start the demo with the help of the `./start-quiz.sh` in the current working directory.

- Open `app.js` in your editor.

## Presentation assignment

You have 20–30 minutes to prepare a short presentation about
variable declarations in JavaScript.

Use the following code examples to demonstrate the characteristics
of `let` and `const` and explain the differences between them.

Use the following topics and code examples to prepare your presentation.
Demonstrate the JavaScript code in your editor and show its output in the
Node.js REPL console. No additional presentation slides are required.

No additional presentation slides are required.

## Tasks

### 1. Variable declarations and assignments

A declaration creates a named binding. An assignment associates a value with that binding. Unlike Java, JavaScript does not require you to specify a variable's data type in its declaration.

- Enter this into the Node.js REPL console and inspect what happens.

    ```javascript
    let taskTitle = 'Review code';
    let remainingMinutes = 30;

    console.log(taskTitle, remainingMinutes);
    ```

- Extend the example by assigning new values to both variables and outputting the new values.
    - How to declare a variable using `let`.
    - The difference between declaration, initialization and reassignment.
    - Which characters are permitted in variable names.
    - The camelCase naming convention.

### 2. Dynamic typing

JavaScript is a dynamically typed programming language.

- Explain whether a JavaScript variable has a fixed data type.

    ```javascript
    let value = 42;

    console.log(value, typeof value);

    value = '42';

    console.log(value, typeof value);
    ```

### 3. Constants

- Demonstrate what happens when you try to assign a new value to `maxMinutes`. 

    ```javascript
    const maxMinutes = 60;

    console.log(maxMinutes);
    ```

- Also demonstrate what happens when a constant is declared without an initial value:

    ```javascript
    const deadline;
    ```

Explain:

- How to declare a constant.
- Whether a constant requires an initial value.
- Whether a constant can be reassigned.
- Whether any part of the script executes when it contains an
  invalid constant declaration.

- Remove the invalid statements after each demonstration.

### 4. Redeclaration

- Demonstrate what happens when a variable is declared twice using `let`:

    ```javascript
    let remainingMinutes = 30;
    let remainingMinutes = 20;
    ```

- Also demonstrate what happens when a constant is declared twice:

    ```javascript
    const maxMinutes = 60;
    const maxMinutes = 90;
    ```

    - Use the existing declarations in your script and temporarily add the duplicate declaration. 
    - Perform these demonstrations separately and remove the invalid declarations afterwards. 
    - Explain the difference between reassignment and redeclaration.

The `var` keyword and object values are not part of this presentation.

## References

- [Grammar and types — Declarations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#declarations)
- [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
- [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)

## Solution

[Variable Declarations with let and const - Solution](./solution/README.md)