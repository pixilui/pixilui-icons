# @pixilui/icons

1,490 animated icons for AI products, in React, Vue, Svelte and plain SVG. Each one moves when you hover its button, and 84 of them also follow your app: working, done, failed, copied. CSS only, no animation library.

[Browse the icons](https://icons.pixilui.com) · [Full guide](https://github.com/pixilui/pixilui-icons#readme) · Made by [PixilUI](https://pixilui.com/?utm_source=pixilui-icons&utm_medium=github)

```bash
npm install @pixilui/icons
```

```tsx
// React
import { IconCopyCheck } from "@pixilui/icons/react/copy-check";
// Vue
import { IconCopyCheck } from "@pixilui/icons/vue/copy-check";
// Svelte
import IconCopyCheck from "@pixilui/icons/svelte/copy-check";
```

```tsx
<button className="inline-flex items-center gap-2" data-state={copied ? "copied" : undefined}>
  <IconCopyCheck size={20} /> Copy
</button>
```

- **One path per icon.** Your dev server and build read only what you import. There is no single file for all of them.
- **The element around the icon drives it.** Hover and focus play it, `data-state` sets a state, `data-working` loops it.
- **Types** are in `@pixilui/icons/types/react`, `/vue` and `/svelte`: `import type { IconProps } from "@pixilui/icons/types/react"`.
- **`still`** turns motion off. Still SVG files are in `@pixilui/icons/still/<id>.svg`, moving ones in `@pixilui/icons/svg/<id>.svg`.
- **`@pixilui/icons/icons.json`** lists every icon with its meaning and states.

The icons and code are MIT. The files named `brand-*` are other companies' logos, which that license doesn't cover: see LOGOS.md.

## PixilUI, the component library with taste

These icons come from [PixilUI](https://pixilui.com/?utm_source=pixilui-icons&utm_medium=github): React components for AI products, and everything around them. Copy them into your app, or let your AI install them. **[Join waitlist](https://pixilui.com/?utm_source=pixilui-icons&utm_medium=github)**
