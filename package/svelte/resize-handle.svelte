<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-resize-handle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-resize-handle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-resize-handle .f{animation:pxi-resize-handle-f 1s}@keyframes pxi-resize-handle-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.72)}38%{transform:scale(.72);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:scale(1.05)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-resize-handle .a{animation:pxi-resize-handle-a 1s}@keyframes pxi-resize-handle-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-5px,-5px) scale(.8)}38%{transform:translate(-5px,-5px) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translate(1px,1px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-resize-handle .b{animation:pxi-resize-handle-b 1s}@keyframes pxi-resize-handle-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-5px,-5px)}40%{transform:translate(-5px,-5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(1.2px,1.2px)}86%{transform:none}}}.pxi-resize-handle .f{transform-box:view-box;transform-origin:3.25px 3.25px}";
  const shapes = "<path class=\"f\" d=\"M20.75 7.5L20.75 7.5A4.25 4.25 0 0 0 16.5 3.25L8 3.25A4.75 4.75 0 0 0 3.25 8L3.25 16.5A4.25 4.25 0 0 0 7.5 20.75L7.5 20.75\"/><path class=\"a\" d=\"M21 12L12 21\"/><path class=\"b\" d=\"M21 17L17 21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="resize-handle" {css} {shapes} {...props} />
