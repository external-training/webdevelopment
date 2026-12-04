# 09 — Arrays

## Starting point

- Open `http://localhost:5500/java-script/exercises/09-arrays/index.html` in your browser.

## Live coding

_Unless instructed otherwise, append JavaScript snippets to `app.js`, save and reload after each change._

- Open `app.js` and DevTools → Console.

- Inspect the supplied array.

    ```javascript
    console.log(tasks);
    console.log(tasks[0], tasks[2]);
    console.log(tasks.length);
    console.log(tasks[tasks.length - 1]);
    console.log(tasks[99]);
    console.log(typeof tasks, Array.isArray(tasks));
    console.log(Boolean([]));
    ```

    - Arrays are zero-indexed: the first element is at index `0`.
    - Results: first and third elements; length `3`; last element `Deploy`.
    - The last element of a non-empty, dense array is at index `length - 1`.
    - Accessing a nonexistent index normally returns `undefined` instead of throwing an exception, unlike Java arrays.
    - `typeof tasks` returns `object`: arrays are objects.
    - `Array.isArray()` is the appropriate array check.
    - Even an empty array is truthy.

- Create arrays using literals and the Array constructor.

    ```javascript
    const otherTasks = new Array('Plan', 'Implement');
    const guessWhat = new Array(3);

    console.log(otherTasks);
    console.log(guessWhat.length, guessWhat[0]);

    const mixedValues = ['Review code', 42, false];
    console.log(mixedValues);
    ```

    - An array can contain values of different types.
    - Prefer literals.
    - `new Array(3)` creates three empty slots, not an array containing 3.
    - `new` is constructor syntax; its mechanics are covered in the OOP part.

- Grow and shrink an array by assigning an element beyond its current length and by changing `length`.

    ```javascript
    const numbers = [10, 20, 30];

    numbers[5] = 60;
    console.log(numbers);
    console.log(numbers.length);
    ```

    - Unlike Java arrays, JavaScript arrays can grow and shrink dynamically.
    - Length is now `6`; indices `3` and `4` are empty slots (explained in Exercise 11).
    - `length` is not necessarily the number of populated elements.

    ```javascript
    numbers.length = 2;
    console.log(numbers);
    ```

    - Result: `[10, 20]`.
    - Reducing `length` removes elements beyond the new length.

- Change the first element of the constant array.

    ```javascript
    tasks[0] = 'Review pull request';
    console.log(tasks);
    ```

    - `const` prevents rebinding, not mutation of the existing array.

- Temporarily try to assign a different array to `tasks`.

    ```javascript
    tasks = ['New task'];
    ```

    - Reload → `TypeError`.

- Remove the temporary code just added.

- Append and prepend elements. Inspect the returned lengths.

    ```javascript
    console.log(tasks.push('Read documents'));
    console.log(tasks.unshift('Plan events'));
    console.log(tasks);
    ```

    - Results: `4`, `5`; both methods mutate the array and return its new length.

- Remove the last and first elements.

    ```javascript
    console.log(tasks.pop());
    console.log(tasks.shift());
    console.log(tasks);
    ```

    - Results: `Read documents`, `Plan events`; both methods return the removed element, not the array.

- Extract the first two elements using `slice()`.

    ```javascript
    console.log(tasks.slice(0, 2));
    console.log(tasks);
    ```

    - Result: `['Review pull request', 'Write tests']`.
    - Returns a new array; the end index is excluded.
    - Does not modify the original array.

- Remove the second element using `splice()`.

    ```javascript
    console.log(tasks.splice(1, 1));
    console.log(tasks);
    ```

    - Result: `['Write tests']`.
    - Removes one element starting at index `1` and returns an array containing the removed elements.
    - Modifies the original array.

- Restore the removed element using `splice()`.

    ```javascript
    tasks.splice(1, 0, 'Write tests');
    console.log(tasks);
    ```

    - Inserts an element at index `1` without removing any elements.

- Search for elements.

    ```javascript
    console.log(tasks.indexOf('Write tests'));
    console.log(tasks.indexOf('Missing task'));
    console.log(tasks.includes('Deploy'));
    console.log(tasks.includes('deploy'));
    ```

    - Results: `1`, `-1`, `true`, `false`. 
    - Strings are case-sensitive.

- Summarize the mutating methods and the search methods.
    - `push`, `unshift`, `pop`, `shift` and `splice` mutate.
    - `slice`, `indexOf` and `includes` do not.
