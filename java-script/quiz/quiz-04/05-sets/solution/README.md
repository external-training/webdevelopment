# Quiz 04 — Group E — Sets : Solution

### 1. Creating a Set

- The results are `2`, `true` and `false`.
    - `titles` has three elements but the repeated 'Review code' occurs only once in the Set.
    - `size` counts entries.
    - `has` tests membership.

### 2. Adding, removing and iterating

- `delete` returns `true`.
    - Iteration logs 'Deploy' and 'Write tests'.
    - Adding Deploy again does not add another entry or move it. 
    - `add` returns the Set.
    - `delete` reports whether an existing entry was removed.

### 3. Object identity

- The results are `2`, `false` and `true`. 
    - `first` and `second` are distinct objects, even though their properties match. 
    - A repeated first reference does not add an entry.
    - A fresh object is not already in the Set.

## References

- [Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)
