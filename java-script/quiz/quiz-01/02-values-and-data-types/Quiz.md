# Quiz 02 — Values and Data Types

## Learning objectives

- Identify the types of JavaScript values.
- Use the `typeof` operator.
- Become familiar with `undefined` and `null`.

## Starting point

- Open `index.html` in your browser.
- Open `app.js` in your editor.
- Open the browser's developer tools and select the Console tab.

To output values to the browser console, use `console.log()`. Add the following statement to `app.js`:

```javascript
console.log('Hello World');
```

Save the file and refresh the browser. You can also output multiple values using a single statement:

```javascript
console.log('Hello World', 42);
```

This introduction is only intended to help you prepare your code. It is not part of your presentation.

## Presentation assignment

You have 20–30 minutes to prepare a short presentation about JavaScript
values and their data types.

Prepare JavaScript code examples that demonstrate the following topics.
Show the code and its results in the browser console during your
presentation.

No additional presentation slides are required.

## Presentation content

### 1. Values and the typeof operator

A literal is a source code representation of a value. JavaScript provides the `typeof` operator to inspect the type of a value.

Use the following code as a starting point for your presentation:

```javascript
console.log(typeof 42);
console.log(typeof 3.5);
console.log(typeof 'JavaScript');
console.log(typeof true);
console.log(typeof false);
console.log(typeof '42');
console.log(typeof 'A');
console.log(typeof "A");
```

Use these examples to explain:

- The data types represented by these literals.
- Whether JavaScript distinguishes between integer and floating-point
  types.
- Whether JavaScript has a separate character type.
- The difference between single and double quotes.
- The type of the value returned by `typeof`.

### 2. The values undefined and null

JavaScript provides two special values: `undefined` and `null`. A variable declared using `let` does not necessarily require an initial value.

```javascript
let missingValue;

console.log(missingValue, typeof missingValue);

missingValue = null;

console.log(missingValue, typeof missingValue);
```

Demonstrate the initial value and how it changes after the assignment. Also show the results of:

```javascript
console.log(typeof undefined);
console.log(typeof null);
```

## References

- [JavaScript data types and data structures — Primitive values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures#primitive_values)
- [typeof](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof)
- [undefined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)
- [null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)
