<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-text{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text .s{animation:pxi-draw .26s cubic-bezier(.23,1,.32,1) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text .b{animation:pxi-draw .3s cubic-bezier(.23,1,.32,1) .2s both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text .f{animation:pxi-draw .22s cubic-bezier(.23,1,.32,1) .42s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-text .s,.pxi-text .b,.pxi-text .f{stroke-dasharray:1}";
  const shapes = "<path class=\"s\" pathLength=\"1\" d=\"M12 3.5L12 20.5\"/><path class=\"b\" pathLength=\"1\" style=\"--i:0\" d=\"M12 3.5H17A2 2 0 0 1 19 5.5V6.75\"/><path class=\"b\" pathLength=\"1\" style=\"--i:1\" d=\"M12 3.5H7A2 2 0 0 0 5 5.5V6.75\"/><path class=\"f\" pathLength=\"1\" d=\"M9 20.5L15 20.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="text" {css} {shapes} {...props} />
