---
layout: pageBar
class: content-offset
---

# Browser Default Styles

<div>
  <img src="/images/user-agent-stylesheets.svg" alt="Different browsers have their own user-agent stylesheets, each defining default margins, heading sizes, link colors and form controls." class="w-full mx-auto block" style="max-height: 36.5vh; object-fit: contain;" />
</div>

<p style="text-align: center;"><strong>Author CSS can override these defaults.</strong></p>

<Button url="http://localhost:5500/css/demo/01-browser-default-css/index.html" type="demo" />

<!--
- Recall the same HTML without an author stylesheet.
  - Headings, paragraphs and links still have styles.
  - Browsers supply these through a user-agent stylesheet.
- Introduce the term origin.
  - Origin answers: who provided the CSS?
  - **User agent**: the browser's defaults.
  - **Author**: styles supplied by the website developer.
  - **User**: personal styles, often used for accessibility.
- Point to the three browsers in the illustration.
  - Each has a user-agent origin.
  - Their default appearance can differ.
-->
