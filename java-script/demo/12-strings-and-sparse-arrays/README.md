# Demo 12 — Strings and Sparse Arrays

## Starting point

- Open `https://github.com/crasyhorse/webdevelopment/blob/main/java-script/demo/12-strings-and-sparse-arrays/README.md` in your browser.

- Start the demo with `bash ./start-demo.sh` in the current working directory.

## Live coding

- Recall the emoji example from the Strings demo. 
    - Compare a string's length with the number of values produced by `for...of`.

    ```javascript
    console.log(text.length);

    for (const char of text) {
        console.log(char);
    }
    ```

    - Strings are like arrays iterables.
    - Results: `4`, followed by `A`, `😀`, `B`.
    - String length counts UTF-16 code units; the string iterator yields Unicode code points.
    - The emoji occupies two UTF-16 code units but represents one code point. 
    - A code point does not always correspond to a complete visible character.

- Recall the Array constructor example. 
    - Compare an array with empty slots and an array containing explicit `undefined` values.

    ```javascript
    console.log(emptySlots, emptySlots.length, emptySlots[0]);
    console.log(undefinedValues, undefinedValues.length, undefinedValues[0]);
    ```

    - Both arrays have length three. 
    - Reading index zero produces `undefined` in both cases.
    - The first array contains no elements at these indices
    - The second contains three elements whose values are `undefined`.

- Check whether a property actually exists.

    ```javascript
    console.log(0 in emptySlots, 0 in undefinedValues);
    ```

    - Results: `false`, `true`.
    - The `in` operator checks whether the property exists, including inherited properties.
    - It does not check the property's value.
    - Reading an absent index is not equivalent to establishing whether the index exists.

- If time permits, compare the iteration behavior.

    ```javascript
    for (const key in emptySlots) {
        console.log(key);
    }

    for (const key in undefinedValues) {
        console.log(key);
    }
    ```

    - The first loop produces no output; the second produces the string keys `0`, `1`, `2`.
    - In contrast, `for...of` produces three `undefined` values for both arrays in this example.
    - Array methods can distinguish between empty slots and explicitly stored `undefined` values. 

## References (MDN)

- [String: length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length)
- [for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)
- [Array: empty slots](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#array_methods_and_empty_slots)
