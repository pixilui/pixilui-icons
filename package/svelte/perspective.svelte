<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-perspective{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-perspective *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-perspective .b{animation:pxi-perspective-b 1s}@keyframes pxi-perspective-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.12,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.06,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.97,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-perspective .g{animation:pxi-perspective-g 1s}@keyframes pxi-perspective-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.12,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1.06,.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:scale(.97,1)}94%{transform:none}}}.pxi-perspective .b{transform-box:view-box;transform-origin:12px 12px}.pxi-perspective .g{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"b\" d=\"M3 7.64A1.4 1.4 0 0 1 4.11 6.27L18.59 3.25A2 2 0 0 1 21 5.21L21 18.79A2 2 0 0 1 18.59 20.75L4.11 17.73A1.4 1.4 0 0 1 3 16.36Z\"/><path class=\"g\" d=\"M3 12H21M12 4.8V19.2\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="perspective" {css} {shapes} {...props} />
