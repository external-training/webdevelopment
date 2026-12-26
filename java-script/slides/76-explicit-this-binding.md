---
layout: pageBar
class: content-offset
---

# `this` and the Call Site

<div>
  <img src="/images/this-call-site.svg" alt="The same function inspect() has undefined as this in strict mode and globalThis in sloppy mode for a plain call; task.inspect() uses task as the receiver." class="w-full mx-auto block" style="max-height: 36vh; object-fit: contain;" />
</div>

- The call site determines `this` in a regular function.
- Calling a detached method as a plain function does not preserve its receiver.

<!--
- The two calls invoke the same function value. For example, assign inspect to task.inspect.
- Strictness is determined by the called function's code.
- In this workshop's Node.js REPL, top-level this is globalThis; distinguish it from a normal Node.js file and ES modules.
-->
