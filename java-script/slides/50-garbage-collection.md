---
layout: pageBar
class: content-offset
---

# Memory Management and Garbage Collection

<div>
  <img src="/images/garbage-collection.svg" alt="A task object remains reachable with one reference and becomes eligible for collection when no reference path remains." class="w-full mx-auto block" style="max-height: 38vh; object-fit: contain;" />
</div>

<p style="text-align:center; font-size: 1.05rem; line-height: 1.35">Unreachable objects are eligible for automatic garbage collection.</p>

<!--
- JavaScript manages memory automatically: allocate, use and reclaim.
- Follow the diagram:
  - Two bindings initially refer to the same object.
  - Removing one reference leaves the object reachable.
  - Without a path from any root, the object is eligible for collection.

- Mark-and-sweep is a foundational tracing garbage collection algorithm.
  - Mark: Start from roots (e.g. global objects and live execution state).
    Traverse the object graph and mark all reachable objects.
  - Sweep: Reclaim memory occupied by unmarked objects.
  - The algorithm identifies live objects rather than tracking garbage directly.
  - Unreachable cycles can be collected, unlike with simple reference counting.

- A basic non-moving mark-and-sweep collector can cause fragmentation.
  - Modern collectors may compact memory and use other optimizations.
- Collection timing is not guaranteed. Unneeded but reachable objects can cause memory leaks.

- Reference: [Memory_management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management)
-->
