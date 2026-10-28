---
layout: pageBarTwoCols
class: content-offset
---

# Distribute Items Along the Main Axis

::left::

<div class="mt-6"></div>

```css
.actions {
  display: flex;
  justify-content: flex-start;
}
```

<div class="mt-6"></div>

```css
.actions {
  display: flex;
  justify-content: center;
}
```

<div class="mt-6"></div>

```css
.actions {
  display: flex;
  justify-content: space-between;
}
```

::right::

<div class="mt-4"></div>

<div>
  <img src="/images/flex-justify-start.svg" alt="Demonstration of justify-content: flex-start." class="block mx-auto w-full" style="max-height: 43vh; object-fit: contain;" />
</div>

<div class="mt-4"></div>

<div>
  <img src="/images/flex-justify-center.svg" alt="Demonstration of justify-content: center." class="block mx-auto w-full" style="max-height: 43vh; object-fit: contain;" />
</div>

<div class="mt-4"></div>

<div>
  <img src="/images/flex-justify-space-between.svg" alt="Demonstration justify-content: space-between." class="block mx-auto w-full" style="max-height: 43vh; object-fit: contain;" />
</div>

<style>
.slidev-code {
  font-size: 0.75rem !important;
  line-height: 1.2 !important;
}
</style>

<!--
- Ask Group 3 to demonstrate `justify-content`.
  - Keep the container width unchanged.
  - Change only `justify-content`.
- Compare the three examples.
  - `flex-start`: items are packed at the start.
  - `center`: items are centered as a group.
  - `space-between`: first and last items reach the edges.
- Explain what is being distributed.
  - `justify-content` distributes available free space.
  - It does not normally change the items' sizes.
  - No free space means there may be no visible difference.
- Connect to the previous slide.
  - Alignment follows the main axis.
  - With `flex-direction: column`, it works vertically in this example.
-->
