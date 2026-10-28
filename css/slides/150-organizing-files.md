---
layout: pageBar
class: content-offset
---

# Slice the Stylesheet by BEM Block

<div>
  <img src="/images/css-sliced-stylesheets.svg" alt="One large style.css containing mixed rules is split into tokens.css and base.css for foundations, and task-list.css, task-form.css and task-card.css for individual BEM blocks." class="block mx-auto w-full" style="max-height: 35vh; object-fit: contain;" />
</div>

<div class="mt-5"></div>

- Start with one large `style.css`, then split it into focused files.
- Keep **foundations** separate; give each **BEM block** its own stylesheet.
- A bug in `.task-list__item` should lead you straight to **`task-list.css`**.

<!--
- Point to the big stylesheet on the left.
  - Everything is mixed together.
  - Finding one component means scrolling and searching.
- Point to the files on the right.
  - `tokens.css` and `base.css` hold shared foundations.
  - Each component file maps to one BEM block.
- Stress the main rule.
  - Split by **what** a file is about, not by property type.
  - `task-list.css` is clearer than `colors.css` or `layout.css`.
- Next: a second problem emerges when developers override scattered rules.
-->
