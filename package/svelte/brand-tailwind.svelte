<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-tailwind{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-tailwind *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-tailwind .a{animation:pxi-brand-tailwind-a 1.2s}@keyframes pxi-brand-tailwind-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-2px) skewX(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(1.8px) skewX(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-tailwind .b{animation:pxi-brand-tailwind-b 1.2s}@keyframes pxi-brand-tailwind-b{0%,8%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateX(-2px) skewX(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(1.8px) skewX(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-brand-tailwind path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-tailwind path{fill:#06B6D4}";
  const shapes = "<path class=\"a\" d=\"M12 6Q8 6 7 10Q8.5 8 10.5 8.5C11.26 8.69 11.8 9.24 12.41 9.85C13.39 10.85 14.52 12 17 12Q21 12 22 8Q20.5 10 18.5 9.5C17.74 9.31 17.2 8.76 16.59 8.15C15.61 7.15 14.48 6 12 6\"/><path class=\"b\" d=\"M7 12Q3 12 2 16Q3.5 14 5.5 14.5C6.26 14.69 6.81 15.24 7.41 15.85C8.39 16.85 9.52 18 12 18Q16 18 17 14Q15.5 16 13.5 15.5C12.74 15.31 12.2 14.76 11.59 14.15C10.61 13.15 9.48 12 7 12\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-tailwind" {css} {shapes} {...props} />
