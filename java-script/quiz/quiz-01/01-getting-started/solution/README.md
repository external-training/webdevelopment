# Quiz 01 — Group A — Getting Started with JavaScript : Solution

- `defer` downloads the classic script while parsing continues and executes it after parsing, before `DOMContentLoaded`. 
    - Deferred classic scripts execute in document order. 
    - Without `defer` or `async`, a conventional external script in the head blocks parsing while it loads and executes.

- The message appears in DevTools → Console.

- Without strict mode, assigning to the non-writable `Math.PI` is silently ignored.
    - Its original value (`3.141592653589793`) is logged. 
    - With strict mode, the assignment throws `TypeError`; the following statement is not executed. 
    - Strict mode turns certain silent failures into errors and helps detect mistakes. 
    - Enable it with the directive at the beginning of the script. Remove the temporary experiment.

## References

- [The script element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script)
- [console.log()](https://developer.mozilla.org/en-US/docs/Web/API/console/log_static)
- [Strict mode](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode)
