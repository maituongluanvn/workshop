---
name: ui
description: How to build and check screens in this project with Vue, Tailwind and the DESIGN.md style. Use when creating or changing any component, page or style.
---

# UI work

1. Read `DESIGN.md`.
2. Look for a shared component first. Extend it instead of copying it.
3. Use the token names from the Tailwind theme. No hex values and no Tailwind palette
   colors such as `bg-blue-50`.
4. Build every state that applies: empty, error, long text, missing image.
5. Read projects from the one data file.
6. Use only our own text and images.

## Check before you finish

Open the screen in a browser and look at screenshots. Passing tests do not show that it
looks right.

- 390px and 1280px wide
- Keyboard only: visible focus, sensible order, Escape closes menus
- Moving content can be paused and stops with `prefers-reduced-motion`
- Text contrast at least 4.5:1

## Lessons

None yet.
