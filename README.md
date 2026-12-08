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

### Interactive 3D glass slab tracking

For pointer-driven tilt and reflection on `.kc-dialog-panel` elements, update these CSS custom properties on `pointermove` (resetting on `pointerleave`):

- `--slab-x`, `--slab-y`: pointer coordinates inside the slab (`50%`, `0%` default)
- `--slab-rx`, `--slab-ry`: X/Y tilt in degrees (`0deg` default)
- `--slab-angle`: specular bevel & reflection angle (`136deg` default)
