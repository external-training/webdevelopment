# Solution 02 — Iteration

## Starting point

The examples use the supplied `tasks` array and `task` object from Exercise 02. Start the Node.js console using `bash ./start-demo.sh` in the exercise directory.

## Task 1 — Iterating over an array

The conventional `for` loop reads each array element using its index. The same iteration can be expressed using `for...of` without managing an index variable.

```javascript
for (const title of tasks) {
    console.log(title);
}
```

Both loops produce:

```text
Review code
Write tests
Deploy
```

- A declaration with `const` is valid here because a new binding is created for each iteration.
- The purpose of `for...of` is comparable to Java's enhanced for loop.

Arrays are iterable. An iterable is a value that supports iteration through a sequence of values. Ordinary object literals are not iterable by default.


A `for...in` loop behaves differently:

```javascript
for (const key in tasks) {
    console.log(key, tasks[key]);
}
```

Output:

```text
0 Review code
1 Write tests
2 Deploy
```

The variable `key` contains a property name. The names `'0'`, `'1'` and `'2'` are strings, not numbers. Bracket notation retrieves the value associated with each property name.

| `for...of` | `for...in` |
|---|---|
| Iterates values supplied by an iterable's iterator. | Enumerates enumerable string property names, including inherited ones. |
| For the supplied array, yields the task titles. | For the supplied array, yields the string index keys. |
| Preferred for iterating array values. | Useful when enumerating property names. |

## Task 2 — Iterating over an ordinary object

```javascript
for (const key in task) {
    console.log(key, task[key]);
}
```

Output:

```text
title Review code
estimatedMinutes 45
completed false
```

The bracket notation `task[key]` evaluates the variable `key` and accesses the property with the resulting name. Dot notation `task.key` would instead look for a property named `key`.

Trying to use `for...of` directly on the supplied ordinary object produces an error:

```javascript
for (const value of task) {
    console.log(value);
}
```

The result is a `TypeError`: the object is not iterable by default. Having properties does not automatically make a value iterable.

## Task 3 — Additional named array properties

Add the experimental property and execute the two loops from Task 1 again.

```javascript
tasks.description = 'Workshop tasks';

for (const title of tasks) {
    console.log(title);
}
```

Output:

```text
Review code
Write tests
Deploy
```

The default array iterator still produces only the values at successive array indices. It does not visit the additional named property.

```javascript
for (const key in tasks) {
    console.log(key, tasks[key]);
}
```

Output:

```text
0 Review code
1 Write tests
2 Deploy
description Workshop tasks
```

The `for...in` loop enumerates enumerable string property names, so it includes `description`.

```javascript
console.log(tasks.length);
```

Result: `3`.

Arrays are objects and can have additional named properties. A property such as `description` is not an array element because its name is not an array index. It does not increase the array's length.

Restore the original array:

```javascript
delete tasks.description;
```

## Key takeaways

- Use `for...of` to iterate values from an iterable.
- Use `for...in` to enumerate enumerable string property names, including inherited ones.
- Use bracket notation to access a property whose name is stored in a variable.

## Further reading

- [MDN – for...of](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of)
- [MDN – for...in](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...in)
- [MDN – Iterators and generators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators)
