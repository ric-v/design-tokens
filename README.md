# `@trade-automata/design`

Shared HSL color tokens, optical 3D glass slab surfaces, frosted menus, and Tailwind preset consumed by **trauma** (`[data-theme="dark"]`) and **drawdown** (`.dark`).

## Usage

Import `tokens.css` (plus `surfaces.css` for the shared `.kc-*` classes) in your app stylesheet:

```css
@import "@trade-automata/design/tokens.css";
@import "@trade-automata/design/surfaces.css";
```

And add the Tailwind preset in `tailwind.config.*`:

```js
presets: [require("@trade-automata/design/tailwind-preset")]
```

### Interactive optical glass slab tracking

For pointer-driven specular reflection on `.kc-dialog-panel` elements, update these CSS custom properties on `pointermove` (resetting on `pointerleave`):

- `--slab-x`, `--slab-y`: pointer coordinates inside the slab (`50%`, `0%` default)
- `--slab-angle`: specular bevel & reflection angle (`136deg` default)

### Glass slab popovers and calendar

Add `.kc-slab` to any surface (or to a `.kc-menu` popover) to give it the same optical glass slab as `.kc-dialog-panel`. The date picker calendar uses `.kc-cal-head`, `.kc-cal-day`, `.kc-cal-today`, `.kc-cal-selected`, `.kc-cal-range-middle` and `.kc-cal-outside`.

### Glass buttons, fields and menus

- Buttons: `.kc-btn` plus one of `.kc-btn-primary`, `.kc-btn-danger`, `.kc-btn-glass` (outline/secondary/toggle) or `.kc-btn-ghost`. Apps keep size and padding.
- Fields: `.kc-field` for inputs, textareas and select/date triggers (recessed glass well, focus ring, `[data-state="open"]`).
- Menus: `.kc-menu` is a thin glass slab with the same bevel; rows use `.kc-menu-item` (`[data-highlighted]` for Radix).
