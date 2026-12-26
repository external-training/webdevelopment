---
layout: pageBar
class: content-offset
---

# The Call Stack

<div>
  <img src="/images/call-stack.svg" alt="Five snapshots show nested calls and normal returns." class="w-full mx-auto block" style="max-height: 38vh; object-fit: contain;" />
</div>

<p style="text-align:center; font-size: 1.05rem; line-height: 1.35">The active context is on top. A normal call pushes a context; returning pops it and resumes the caller (LIFO).</p>

<!--
- The Call Stack tracks executing scripts and function calls.
  - Each entry represents an execution context (stack frame).
  - Last-In, First-Out (LIFO).

- Walk through the diagram:
  - The script starts executing.
  - Calling `describeTask()` pushes a new context.
  - Calling `remaining()` pushes another context.
  - The top context executes; its callers are suspended.
  - Returning from `remaining()` pops its context and resumes `describeTask()`.
  - Returning from `describeTask()` pops its context and resumes the script.

- When the script finishes, its context is removed.
  - An empty stack does not terminate the browser runtime.
- Excessive nested calls can cause a stack overflow.

- Reference: [Call stack](https://developer.mozilla.org/en-US/docs/Glossary/Call_stack)
-->
