# Demo 12 — Typography & Visual Design in the Task Manager

## Starting point

- Open `http://localhost:5500/css/demo/12-visual-design/index.html` and `styles.css`.

- Use the Task Manager heading, reading text and task cards for the experiments below.

## 1. Test font fallbacks

- Set the font family on `.task-manager__reading-text`:

```css
.task-manager__reading-text {
    font-family: "Not Installed Workshop Font", Helvetica, "Times New Roman";
}
```

- Inspect **Rendered Fonts** in DevTools.
    - The missing font is skipped.
    - If available, Helvetica is used; otherwise, the browser tries `Times New Roman`.

## 2. Compare line height and font metrics

- On `.task-manager__reading-text`, compare `line-height: 1`, `1.5` and `2.3` with `font-size: 1rem`.
    - **Observe:** tight, comfortable and overly loose paragraph spacing.

- Temporarily change the heading text to **Manage your tasks more efficiently** and set:

```css
.task-manager__title {
    font-size: 2.5rem;
    max-inline-size: 12ch;
    line-height: 1.2;
}
```

    - The CSS unit `ch` corresponds to the advance width of the zero glyph (`0`) in the current font at the current font size.

- Compare `line-height: 1.2` with `1.5`.
    - Observe the distance between heading lines; headings often need tighter spacing.

- Remove the temporary `.task-manager__title` rules and reload.

## 3. Limit paragraph line length

- Set the following rule:

```css
.task-manager__reading-text {
    max-inline-size: 65ch;
}
```

- Compare `65ch` and `90ch`.
    - Long lines are harder to scan; short lines wrap more often.

## 4. Resize and position a background image

- Find `.task-list__preview` in the third task card.

- In DevTools:
    - Compare `background-size: contain` with `cover`.
    - Change `background-position` to `left center` and `background-repeat` to `repeat`.

- Reload.

## 5. Create a gradient

- Replace the preview's `background-image` with:

```css
background-image: linear-gradient(135deg, #e1ecf2, #c8d59a);
```

- Change `135deg` to `45deg` and compare the direction.
    - A gradient is a background image, not a background color.

- Restore `url("scene.svg")`.

## 6. Compare borders and shadows

- Add the following to `.task-list__item`:

```css
.task-list__item {
    border: 1px solid #cad5e0;
    border-radius: 0.5rem;
    box-shadow: 0 4px 12px fuchsia;
}
```

## 7. Opacity

- Try `.task-list__item { opacity: .5; }`.
    - **Observe:** the entire card, including text and buttons, becomes translucent.
