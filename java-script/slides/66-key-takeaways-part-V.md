---
layout: keyTakeaways
---

- The **engine** executes JavaScript; the **runtime** provides host APIs.
- Each function invocation creates its own **execution context**.
- The **call stack** tracks execution contexts in LIFO order.
- Unreachable objects are eligible for **garbage collection**.
- **Lexical scope** determines which bindings are accessible.
- **Hoisting** establishes bindings in advance; `let` and `const` remain inaccessible until initialization (TDZ).