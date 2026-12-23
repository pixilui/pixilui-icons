<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-close{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-close *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-close .x{animation:pxi-close-x .75s}@keyframes pxi-close-x{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:rotate(-18deg) scale(.74);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(100deg) scale(1.07);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(88deg) scale(.99)}100%{transform:rotate(90deg)}}}.pxi-close .x{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"x\" d=\"M6 6L18 18M18 6L6 18\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="close" {css} {shapes} {...props} />
