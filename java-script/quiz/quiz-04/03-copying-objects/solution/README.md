# Quiz 04 — Group C — Copying Objects : Solution

### 1. Reference assignment and shallow copying

- The results are `true false` and `Review code Deploy`.
    - `sameTask` refers to the original object. 
    - `Object.assign({}, task)` returns a different outer object with the copied property values, so changing its title leaves the original title unchanged.

### 2. Nested objects in a shallow copy

- The original assignee is now Sam and the original tags are review and urgent. 
    - The comparison returns true because the two outer objects share their nested assignee. They also share the tags array.

### 3. Deep copying

- The original still has Sam and review/urgent; deep has Taylor and review/urgent/done. 
    - The identity comparison is false. 
    - Structured cloning makes independent nested objects for supported values. 
    - Functions and DOM nodes cannot be cloned.
    - Cloning a function throws DataCloneError.

## References

- [Object.assign()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign)
- [structuredClone()](https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone)
