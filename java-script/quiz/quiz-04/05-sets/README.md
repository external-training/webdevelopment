# Quiz 04 — Group E — Sets

## Learning objectives

- Create a Set and use its basic operations.
- Understand uniqueness, insertion order and object identity.

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/quiz/quiz-04/05-sets/README.md` in your browser.

- Start the quiz with the help of the `./start-quiz.sh` in the current working directory.

- Open `app.js` in your editor.

## Presentation assignment

You have up to 15 minutes to prepare a short presentation about JavaScript sets, unique values and object identity.

Use the following topics and code examples to prepare your presentation. Demonstrate the JavaScript code in your editor and show its output in the Node.js REPL console.

No additional presentation slides are required.

## Tasks

### 1. Creating a Set

A Set stores unique values and exposes its number of entries through size.

- Execute the following code and inspect its output:

    ```javascript
    const unique = new Set(titles);
    console.log(unique.size);
    console.log(unique.has('Deploy'));
    console.log(unique.has('Missing'));
    ```

- Use this example to explain:
    - Compare the number of array elements and Set entries.
    - Explain what `has()` returns and why a repeated title is not stored twice.

### 2. Adding, removing and iterating

A Set can be modified and is iterable. Its default iterator yields values in insertion order.

- Execute the following code and inspect its output:

    ```javascript
    unique.add('Write tests');
    unique.add('Deploy');
    console.log(unique.delete('Review code'));

    for (const title of unique) {
        console.log(title);
    }
    ```

- Use this example to explain:
    - Explain the effect of adding an existing title and the return value of `delete()`.
    - Predict the order of the remaining entries.

### 3. Object identity

Sets can store objects as well as primitive values. Objects are compared by identity rather than their properties.

- Execute the following code and inspect its output:

    ```javascript
    const first = { id: 1 };
    const second = { id: 1 };
    const tasks = new Set([first, second, first]);

    console.log(tasks.size);
    console.log(tasks.has({ id: 1 }));
    console.log(tasks.has(first));
    ```

- Use this example to explain:
    - Explain why first and second are distinct entries.
    - Predict the three outputs and explain the identity comparison.

## References

- [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)

## Solution

[Sets - Solution](./solution/README.md)
