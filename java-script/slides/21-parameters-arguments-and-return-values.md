---
layout: pageBar
class: content-offset
---

# Parameters, Arguments and Return Values

```javascript
function calculateRemaining(estimated, spent = 5) {
    return estimated - spent;
}
```

- No declared parameter types.
- Flexible number of arguments.
- Only `undefined` triggers a default.
- No explicit return value → `undefined`.

<!--
- Missing arguments produce undefined before default handling; extra arguments are allowed.
- Default expressions can use earlier parameters. Explicit null and zero do not trigger defaults.
- With no returned expression, an ordinary function returns undefined.
- Refer back to the automatic semicolon insertion experiment. A line terminator immediately after return ends the return statement.
- Reference: [Functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions)
- Reference: [Default parameters](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters)
-->
