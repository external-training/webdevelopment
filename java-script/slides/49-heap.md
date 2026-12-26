---
layout: pageBar
class: content-offset
---

# The Heap

<div>
  <img src="/images/heap.svg" alt="Conceptual call stack with a primitive value and a reference to a task object in the heap." class="w-full mx-auto block" style="max-height: 38vh; object-fit: contain;" />
</div>

<p style="text-align:center; font-size: 1.05rem; line-height: 1.35">The call stack tracks execution contexts. The heap provides dynamically managed memory for objects.</p>

<!--
- The Call Stack tracks execution contexts and control flow.
- The Heap provides dynamically managed memory for objects.
  - Objects, arrays and functions have an identity.
  - Multiple bindings can refer to the same object.

- Examine the diagram:
  - value holds a primitive value.
  - task holds a reference value identifying an object.
  - The object is represented in the Heap.
- An object can remain reachable after the function that created it has returned.

- Reference: [Memory_management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)
-->
