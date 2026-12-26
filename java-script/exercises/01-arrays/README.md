# Exercise 01 — Arrays

## Learning objectives

- Explore JavaScript arrays, including their dynamic length, empty slots and ability to hold values of different types.
- Distinguish array values from other objects and understand the effect of `const` on array mutation.
- Add, remove, extract and search for elements using built-in array methods.
- Distinguish methods that modify an array from methods that leave the original array unchanged.

## Starting point

- Open `app.js` in the current exercise directory. It contains a predefined array named `tasks`.
- Open a terminal in the same directory and run `bash ./start-demo.sh`. The script starts a Node.js console in strict mode and executes `app.js`.
- Use `console.log()` to inspect values and the results of expressions and methods.

## Tasks

1. Inspect the supplied `tasks` array and 
    - Log the entire array.
    - How can you access its first and third elements?
    - What does `console.log(tasks.length) give you?
    - Log its last element without using a fixed index.
    - Try to read the value at index `99`. What happens?


2. Inspect the type and truthiness of arrays.
    - What does `console.log(typeof tasks)` return?
    - Check [MDN - JavaScript Arrays](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array) to see if there is a function that checks whether an object is an array or not.
    - Explicitly convert an empty array to a Boolean value. Is an empty array falsy?

3. Experiment. Use the following code and try to guess what the `console.log` statements will show.

    ```javascript
    const otherTasks = new Array('Plan', 'Implement');
    const guessWhat = new Array(3);

    console.log(otherTasks);
    console.log(guessWhat.length, guessWhat[0]);

    const mixedValues = ['Review code', 42, false];
    console.log(mixedValues);
    ```

4. Explore how the length of an array changes. 
    - Create an array named `numbers`.

    ```javascript
    const numbers = [10, 20, 30];
    ```

    - Assign the value `60` to the element at index `5`. What will a `console.log(numbers);` show.
    - Log the array and its length. Inspect the positions between the original elements and the newly assigned element.
    - Change the array's length to `2` and log the array again.

    Hint: The `length` property is writable. Reducing it removes elements at indices greater than or equal to the new length.

5. Modify the constant `tasks` array.
    - Replace its first element with `'Review pull request'` and log the array. Is that possible?
    - Try to execute the following statement:

    ```javascript
    tasks = ['New task'];
    ```

    - Observe the error and inspect `tasks` again. Why did changing an element work, while assigning a new array failed?

6. Add elements to `tasks`.
    - Append `'Read documents'` to the end of the array.
    - Prepend `'Plan events'` to the beginning of the array.
    - Log the return value of each method call, then log the modified array.

    Hint: Use [push()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push) and [unshift()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/unshift). What do these methods return?

7. Remove elements from `tasks`.
    - Remove the last element, then remove the first element.
    - Log the return value of each method call and inspect the resulting array.

    Hint: Use [pop()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/pop) and [shift()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/shift).

    - Compare the resulting array with its state before Task 6.

8. Extract the first two elements from `tasks` without modifying it.
    - Log the extracted elements, then log the original array.

    Hint: Use [slice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice). Its second argument specifies the exclusive end index.

    - Verify that the original array still contains all three elements.

9. Remove and restore an element using [splice()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice).
    - Remove the second element from `tasks` and log both the return value of `splice()` and the modified array.
    - Compare the return value with that of `pop()` and `shift()`.
    - Insert `'Write tests'` at its original position without removing any other element. Log the restored array.

    Hint: The first argument of `splice()` specifies the starting index, the second specifies how many elements to remove, and subsequent arguments specify elements to insert.

10. Search the `tasks` array.
    - Use [indexOf()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf) to find the position of `'Write tests'` and `'Missing task'`. Log both results.
    - Use [includes()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/includes) to check whether the array contains `'Deploy'` and `'deploy'`. Log both results.

    - Compare the return values. Are string comparisons case-sensitive?

**Reference solution:** `../../solutions/01-arrays/`.
