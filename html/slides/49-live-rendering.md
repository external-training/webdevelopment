---
layout: pageBar
class: content-offset
---

# Demo: Rendering performance in DevTools

1. **Layout:** Compare alternating layout reads and writes with batched reads and writes.
2. **Paint:** Compare an animated shadow with an opacity animation.
3. **Composite:** Compare individually animated elements with a shared animation.

Run each script in the browser Console and compare the recordings in **Performance**.

<Button
    url="http://localhost:5500/html/demo/04-rendering/index.html"
    type="demo"
/>

<!--
- Open Demo 04 and follow its README.
  - Copy each script into the Console; do not load all scripts at once.
  - Compare the two variants under the same conditions.
  - Close each demo before starting the next.
- Ask: Which rendering work can be avoided in each case?
  - Observe the actual trace; layer promotion and performance vary by environment.
-->
