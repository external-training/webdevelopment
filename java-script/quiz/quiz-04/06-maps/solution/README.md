# Quiz 04 — Group F — Maps : Solution

### 1. Creating and updating a Map

- The results are `3 60` and `true undefined`. 
    - `set` adds a new key or replaces the value for an existing key.
    - `get` returns `undefined` for missing keys, while has explicitly tests whether the key exists.

### 2. Iterating over a Map

- The outputs are `review 60`, `tests 30`, `deploy 15`. 
    - Iteration follows insertion order. 
    - Updating review changes only its value.

### 3. Objects as keys

- The results are `90`, `undefined` and `true`.
- The fresh object is a different key from the original object.
- Ordinary object property keys are strings or symbols.
-  Map keys can be arbitrary values.
- `delete` returns true when the entry exists.

### Optional — Iterating over keys and values

- `keys` and `values` return iterators over the keys and values respectively, in insertion order.

## References

- [Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map)
