# Quiz 01 — Group E — Arithmetic Operations

## Learning objectives

- Perform arithmetic operations with Number and BigInt.
- Understand the differences between Number and BigInt arithmetic.
- Understand the restrictions when combining numeric types.
- Understand floating-point precision limitations.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-01/05-arithmetic-operators/README.md` in your browser.

- Start the demo with the help of the `./start-quiz.sh` in the current working directory.

- Open `app.js` in your editor.

## Presentation assignment

You have 20–30 minutes to prepare a short presentation about
arithmetic operations in JavaScript.

Prepare code examples that demonstrate arithmetic operations
using Number and BigInt values.

Focus on the differences between the two numeric types rather
than explaining basic mathematical operations.

Use the following topics and code examples to prepare your presentation.
Demonstrate the JavaScript code in your editor and show its output in the
Node.js REPL console. No additional presentation slides are required.

No additional presentation slides are required.

## Task

### 1. Number and BigInt arithmetic

JavaScript supports the following arithmetic operators:

| Operator | Operation |
| --- | --- |
| `+` | Addition |
| `-` | Subtraction |
| `*` | Multiplication |
| `/` | Division |
| `%` | Remainder |

- Use `typeof` to demonstrate the data types of the results. 
    - Explain which operations produce different numeric results when using Number and BigInt.

    ```javascript
    console.log(7 + 2, 7n + 2n);
    console.log(7 - 2, 7n - 2n);
    console.log(7 * 2, 7n * 2n);
    console.log(7 / 2, 7n / 2n);
    console.log(7 % 2, 7n % 2n);
    ```

### 2. Negative operands

- Explain:
    - Whether BigInt division rounds down or truncates towards zero.
    - The sign of the remainder when the dividend is negative.

    ```javascript
    console.log(-7 / 2);
    console.log(-7n / 2n);

    console.log(-7 % 2);
    console.log(-7n % 2n);
    ```

### 3. Combining numeric types

- Demonstrate what happens when Number and BigInt values are combined in an arithmetic expression:
    - Explain the result and correct the expression by using two BigInt operands.

    ```javascript
    console.log(7n + 2);
    ```

### 4. Floating-point precision

- Explain why the result is not exactly `0.3` and whether the same behaviour can occur when using Java's `double` type.

    ```javascript
    console.log(0.1 + 0.2);
    ```

## References

- [Expressions and operators — Arithmetic operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Expressions_and_operators#arithmetic_operators)
- [Division](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Division)
- [Remainder](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder)
- [Number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [BigInt — Operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt#operators)

## Solution

[Arithmetic Operations - Solution](./solution/README.md)