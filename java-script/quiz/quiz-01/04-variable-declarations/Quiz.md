# Quiz 04 — Variable Declarations with let and const

## Learning objectives

- Declare variables using `let` and `const`.
- Understand declaration, initialization and reassignment.
- Understand JavaScript’s dynamic typing.
- Understand the restrictions of `let` and `const`.

## Starting point

- Open `index.html` in your browser.
- Open `app.js` in your editor.
- Open the browser's developer tools and select the Console tab.
- Use `console.log()` to output values to the browser console.

## Presentation assignment

You have 20–30 minutes to prepare a short presentation about
variable declarations in JavaScript.

Use the following code examples to demonstrate the characteristics
of `let` and `const` and explain the differences between them.

Show your code and its results in the browser console during your
presentation.

No additional presentation slides are required.

## Presentation content

### 1. Variable declarations and assignments

A declaration creates a named binding. An assignment associates a value with that binding. Unlike Java, JavaScript does not require you to specify a variable's data type in its declaration.

```javascript
let taskTitle = 'Review code';
let remainingMinutes = 30;

console.log(taskTitle, remainingMinutes);
```

Extend the example by assigning new values to both variables and
outputting the new values.

Explain:

- How to declare a variable using `let`.
- The difference between declaration, initialization and reassignment.
- Which characters are permitted in variable names.
- The camelCase naming convention.

### 2. Dynamic typing

JavaScript is a dynamically typed programming language.

```javascript
let value = 42;

console.log(value, typeof value);

value = '42';

console.log(value, typeof value);
```

Explain whether a JavaScript variable has a fixed data type.

### 3. Constants

```javascript
const maxMinutes = 60;

console.log(maxMinutes);
```

Demonstrate what happens when you try to assign a new value to `maxMinutes`. Also demonstrate what happens when a constant is declared without an initial value:

```javascript
const deadline;
```

Explain:

- How to declare a constant.
- Whether a constant requires an initial value.
- Whether a constant can be reassigned.
- Whether any part of the script executes when it contains an
  invalid constant declaration.

Remove the invalid statements after each demonstration.

### 4. Redeclaration

Demonstrate what happens when a variable is declared twice using `let`:

```javascript
let remainingMinutes = 30;
let remainingMinutes = 20;
```

Also demonstrate what happens when a constant is declared twice:

```javascript
const maxMinutes = 60;
const maxMinutes = 90;
```

Use the existing declarations in your script and temporarily add the duplicate declaration. Perform these demonstrations separately and remove the invalid declarations afterwards. Explain the difference between reassignment and redeclaration.

The `var` keyword and object values are not part of this presentation.

## References

- [Grammar and types — Declarations](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types#declarations)
- [let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)
- [const](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const)
