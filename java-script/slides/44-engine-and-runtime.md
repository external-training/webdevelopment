---
layout: pageBar
class: content-offset
---

# JavaScript Engine and Runtime

<div>
  <img src="/images/engine-runtime.svg" alt="Browser runtime with engine, call stack, heap, Web APIs, scheduling queues and event loop." class="w-full mx-auto block" style="max-height: 38vh; object-fit: contain;" />
</div>

<p style="text-align:center; font-size: 1.05rem; line-height: 1.35"><strong>ECMAScript</strong> defines the language. The engine executes it; the runtime provides the engine and host APIs.</p>

<!--
- Distinguish between three concepts:
  - ECMAScript defines the language.
  - The engine implements the language and executes JavaScript code.
  - The runtime provides the engine and host-specific APIs.

- JavaScript Engine:
  - Examples: V8 (Chrome, Edge, Node.js), SpiderMonkey (Firefox) and JavaScriptCore (Safari).
  - Parses and executes JavaScript code using techniques such as interpretation and Just-in-Time (JIT) compilation.

- Call Stack:
  - Keeps track of active execution contexts.
  - Function calls normally push contexts onto the stack
  - Returning removes them (LIFO).

- Heap:
  - Dynamically managed memory used for data such as objects.
  - The engine automatically manages memory allocation and garbage collection.
  - Discuss memory management shortly, in Part V.

- Web APIs:
  - Provided by the browser, not by ECMAScript.
  - Examples: DOM, Fetch, timers and browser events.
  - Allow interaction with the browser and support asynchronous operations.

- The faded queues and event loop are shown for orientation only.
  - Discuss asynchronous execution in a later part.

- Reference: [Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)
-->