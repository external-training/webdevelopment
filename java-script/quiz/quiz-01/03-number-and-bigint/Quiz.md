# Quiz 03 — Number and BigInt

## Learning objectives

- Understand JavaScript’s two numeric primitive types.
- Understand the precision limitations of Number.
- Represent large integers accurately using BigInt.

## Starting point

- Open `index.html` in your browser.
- Open `app.js` in your editor.
- Open the browser's developer tools and select the Console tab.
- Use `console.log()` to output values to the browser console.

## Presentation assignment

You have 20–30 minutes to prepare a short presentation about
JavaScript's numeric data types.

Prepare JavaScript code examples that demonstrate the differences
between Number and BigInt, particularly their ability to represent
large integer values.

Show your code and its results in the browser console during your
presentation.

No additional presentation slides are required.

## Presentation content

### 1. Numeric data types

Unlike Java, JavaScript does not provide separate primitive types such as `int`, `long`, `float` or `double`. It provides two numeric primitive types: `number` and `bigint`.

Number uses IEEE 754 double-precision binary floating-point representation (64 bits), similar to Java's `double`.

```javascript
console.log(42, typeof 42);
console.log(3.5, typeof 3.5);
console.log(-42, typeof -42);

console.log(42n, typeof 42n);
console.log(-42n, typeof -42n);
```

Show the results in the browser console and explain:

- How to create Number and BigInt literals.
- Which of the two numeric types can represent fractional values.
- Which Java types are most comparable to Number and BigInt.

### 2. The precision limitations of Number

```javascript
console.log(9007199254740991);
console.log(9007199254740992);
console.log(9007199254740993);

console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_SAFE_INTEGER);
```

Demonstrate the precision limitations of Number and explain:

- What the term safe integer means.
- Whether `Number.MAX_SAFE_INTEGER` represents the largest number
  JavaScript can represent.

### 3. BigInt

Demonstrate how BigInt can represent the same integer values:

```javascript
console.log(9007199254740991n);
console.log(9007199254740992n);
console.log(9007199254740993n);
```

Compare the output with the Number examples. Use `typeof` to demonstrate that BigInt is a separate primitive type.

Demonstrate what happens when you try to use a fractional BigInt literal:

```javascript
console.log(3.5n);
```

Remove the invalid statement afterwards. Arithmetic operations are not part of this presentation; another group covers them.

## References

- [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [Number.MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER)
- [Number.MIN_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER)
- [BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt)
