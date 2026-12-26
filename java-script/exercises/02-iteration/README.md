# Exercise 02 — Iteration

## Learning objectives

- Iterate array values with `for...of` and enumerable property names with `for...in`.
- Access object properties using a dynamic property name.
- Investigate how additional named properties affect array iteration.

## Starting point

- Open `app.js` in the current exercise directory. It contains an array named `tasks` and an object named `task`.
- Open a terminal in the same directory and run `bash ./start-demo.sh`. The script starts a Node.js console in strict mode and executes `app.js`.
- Perform the experiments individually in the Node.js console and prepare to explain your observations.

## Tasks

1. Iterate the `tasks` array with a conventional `for` loop.

    ```javascript
    for (let index = 0; index < tasks.length; index++) {
        console.log(tasks[index]);
    }
    ```

    - Refactor the entire loop to use [for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)

    - Create a 2nd loop over the `tasks` array but this time use the [for...in](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in) loop. Log each property name together with its value

    - Where is the difference between those two loops?

2. Iterate over the supplied `task` object.
    - Use `for...in` to log each property name together with its value.
    - How can you access a property when its name is stored in a variable?
    - Would the same loop using `for...of` work for this object? Explain your reasoning.

    Hint: Recall bracket notation from the Objects demo.

3. Experiment with an additional property on the `tasks` array.
    - Add the following property:

    ```javascript
    tasks.description = 'Workshop tasks';
    ```

    - Predict whether the property will appear in the `for...of` and `for...in` loops from Task 1. 
    - Run both loops again.
    - Does the value of `tasks.length` change?
    - Explain why the two loops behave differently.
    - Remove the experimental property using `delete tasks.description;`.

**Reference solution:** `../../solutions/02-iteration/`.
