<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-blocks{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-blocks *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-blocks .l{animation:pxi-draw .32s cubic-bezier(.23,1,.32,1) calc(var(--i)*140ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-blocks .f{animation:pxi-blocks-f .55s}@keyframes pxi-blocks-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(.9)}65%{transform:scale(1.03)}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-blocks .l{stroke-dasharray:1}";
  const shapes = "<path class=\"f\" d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path class=\"l\" pathLength=\"1\" style=\"--i:0\" d=\"M3 9H21\"/><path class=\"l\" pathLength=\"1\" style=\"--i:1\" d=\"M9 9V21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="blocks" {css} {shapes} {...props} />
