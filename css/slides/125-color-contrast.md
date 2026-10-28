---
layout: pageBarTwoCols
class: content-offset
---

# Color Contrast

::left::

<div>
  <img src="/images/contrast-low.svg" alt="Gray text on white with insufficient contrast" class="block mx-auto w-full" style="max-height: 39vh; object-fit: contain;" />
</div>

::right::

<div>
  <img src="/images/contrast-high.svg" alt="Dark slate text on white with sufficient contrast" class="block mx-auto w-full" style="max-height: 39vh; object-fit: contain;" />
</div>

::below::

<div class="mt-5"></div>

- WCAG AA: normal text **4.5:1**, large text **3:1**.
- Required non-text UI information and graphical objects: **3:1**.

<!--
- Compare the two Task Manager cards.
  - Left: light gray text on white is difficult to read.
  - Right: darker text on white is much easier to read.
  - Only the text color changes.
- Explain contrast.
  - Contrast describes the difference in relative luminance
    between the foreground and background.
  - Higher contrast generally makes text easier to distinguish.
- Explain the WCAG AA requirements.
  - Normal text: at least 4.5:1.
  - Large text: at least 3:1.
  - Important UI elements and graphical information: 3:1.
- Apply the rules to the examples.
  - Left: `#AAAAAA` on white → 2.32:1 → fails.
  - Right: `#263C55` on white → 11.29:1 → passes.
  - Ask: Which card would be easier to read in bright sunlight?
-->

