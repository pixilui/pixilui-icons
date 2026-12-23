<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-background{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-background *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-background .g{animation:pxi-background-wob .65s}@keyframes pxi-background-wob{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1.08,.9)}60%{transform:scale(.96,1.05)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-background .h{animation:pxi-draw .26s cubic-bezier(.23,1,.32,1) calc(var(--i)*90ms + 80ms) both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-background .g{transform-origin:50% 100%}.pxi-background .h{stroke-dasharray:1}";
  const shapes = "<g class=\"g\"><path d=\"M12 2.5C16 5.4 19.5 9.6 19.5 14A7.5 7.5 0 0 1 4.5 14C4.5 9.6 8 5.4 12 2.5ZM12 8V21.75\"/><path class=\"h\" pathLength=\"1\" style=\"--i:0\" d=\"M12 11.5L15.25 9\"/><path class=\"h\" pathLength=\"1\" style=\"--i:1\" d=\"M12 15L16.5 11.75\"/><path class=\"h\" pathLength=\"1\" style=\"--i:2\" d=\"M12 18.25L16.75 15\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="background" {css} {shapes} {...props} />
