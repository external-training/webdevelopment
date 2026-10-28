# Demo 13 — Accessibility Testing

## Starting point

- Open `http://localhost:5500/css/demo/13-accessibility-testing/index.html` and `styles.css`.
    - **Observe:** the full Task Manager has intentional accessibility problems.

## 1. Run an accessibility audit

- Open DevTools → Lighthouse
    - Choose **Device** and **Accessibility**
    - Generate the report

## 2. Fix insufficient text contrast

- Inspect `.task-manager__reading-text--muted` on the Tasks panel.
    - `#AAAAAA` on white is about **2.32:1**; normal text generally needs **4.5:1** for WCAG AA.

- Change `color` to `#757575` in `styles.css`.


## 3. Repair headings and the missing label

- Add a label immediately before `#task-name`:

```html
<label class="task-form__label" for="task-name">New task</label>
```

- Check the input's accessible name in DevTools.
    - Visual context alone does not give the input an accessible label.

- Inspect the headings in the Task Manager.
    - Change `<h4 id="tasks-heading">Tasks</h4>` to `<h3 id="tasks-heading">Tasks</h3>`.
    - **Why:** it is a subsection of the dashboard's heading and should follow a logical hierarchy.
    

## 4. Show meaning without color

- Inspect the colored dots on the first and third task cards.
    - Ask which dot means **high** or **low** priority without looking at the colors.
    
- Replace each decorative dot with visible text: `High priority` and `Low priority`.
    - Remove `aria-hidden="true"` from both status badges so their text is available to assistive technology.
    - **Why:** color alone must not encode task priority.

## References

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)
