# Quiz 04 — Group D — Modern Object Syntax : Solution

### 1. Object literal syntax

- `title` and `minutes` are equivalent to `title: title` and `minutes: minutes`. 
    - The computed name evaluates property to 'priority'. 
    - The longer form of the method is `format: function(duration) { return `${duration} min`; }`. 
    - Both return `45 min`. 
    - It uses an explicit argument.

### 2. Nullish coalescing

- The results are `30 0`, `Unknown` followed by an empty string, and `30 30`. 
    - `??` preserves zero and the empty string. 
    - Its right operand is evaluated only if the left operand is `null` or `undefined`.

### 3. Optional chaining

- The results are undefined, Unassigned and undefined. 
    - A nullish guarded base short-circuits the chain to undefined. 
    - Without `?.` the access `task.assignee.name` throws when `assignee` is `undefined`.
    - A present non-callable value still causes TypeError with an optional call.

### Optional — Inspecting object properties

- `keys` returns the enumerable own string keys.
- `values` returns their values.
- `entries` returns key–value pairs.

## References

- [Object initializer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer)
- [Nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)
- [Optional chaining](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
