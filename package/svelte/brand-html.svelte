<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-html{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-html *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-html .w{animation:pxi-brand-html-w 1.15s}@keyframes pxi-brand-html-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(1.5deg)}96%{transform:none}}}.pxi-brand-html .w{transform-box:view-box;transform-origin:12px 2px}.pxi-brand-html path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-html path{fill:#E34F26}";
  const shapes = "<path class=\"w\" d=\"M3.25 2H20.75L19.16 19.97L11.98 22L4.84 19.97ZM9.11 10.12L8.92 7.86L17.3 7.86L17.49 5.68L6.51 5.68L7.09 12.35H14.7L14.42 15.21L12 15.88L9.54 15.2L9.38 13.44H7.21L7.48 16.92L12 18.13L16.48 16.92L17.1 10.13Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-html" {css} {shapes} {...props} />
