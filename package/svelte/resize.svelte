<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-resize{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-resize *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-resize .a{animation:pxi-resize-a .9s}@keyframes pxi-resize-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-5px,5px) scale(.6)}30%{transform:translate(-5px,5px) scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(1.8px,-1.8px) scale(1.08)}72%{transform:translate(-.4px,.4px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-resize .b{animation:pxi-resize-b .9s}@keyframes pxi-resize-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.62)}30%{transform:scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.08)}72%{transform:scale(.98)}88%{transform:none}}}.pxi-resize .b{transform-box:view-box;transform-origin:3px 21px}";
  const shapes = "<path class=\"b\" d=\"M12 3L8 3A5 5 0 0 0 3 8L3 16A5 5 0 0 0 8 21L16 21A5 5 0 0 0 21 16L21 12\"/><g class=\"a\"><path d=\"M11.5 12.5L20.5 3.5M14.75 3L19.8 3A1.2 1.2 0 0 1 21 4.2L21 9.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="resize" {css} {shapes} {...props} />
