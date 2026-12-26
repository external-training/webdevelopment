# Demo 15 — Functions as Values and Callbacks

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/15-functions-as-values/README.md` in your browser.

- Start the demo with the help of the `./start-demo.sh` in the current working directory.

## Live coding

- Inspect the supplied functions `upper` and `lower`. 
    - Assign one to another binding and invoke it.

    ```javascript
    const transformTitle = upper;
    console.log(transformTitle('Review code'));
    console.log(transformTitle === upper);
    ```

    - Results: REVIEW CODE, true.
    - Functions are first-class values. 
    - Assignment copies the function reference value.
    - Both bindings refer to the same function.

- Create a function that accepts another function.

    ```javascript
    function transform(text, operation) {
        return operation(text);
    }

    console.log(transform('Review code', upper));
    console.log(transform('Review code', lower));
    console.log(transform('Review code', text => text.length));
    ```

    - Results: `REVIEW CODE`, `review code`, `11`.
    - `transform` is a higher-order function. Its second argument is a callback.
    - Passing a function value is different from invoking the function. 
    - Callbacks are not necessarily asynchronous.

- Temporarily pass the result of a function call instead of the function itself.

    ```javascript
    console.log(transform('Review code', upper('Deploy')));
    ```

    - Result: `TypeError`, because the second argument is a string and cannot be invoked.
    - In the REPL, the error does not end the session. 
    
- Do not retain this temporary statement in `app.js`.

## References (MDN)

- [Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions)
