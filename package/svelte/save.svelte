<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-save{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-save *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-save .r{animation:pxi-save-drop .6s}@keyframes pxi-save-drop{0%{transform:translateY(-5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}25%{transform:translateY(1.2px) scale(1.1,.85)}55%{transform:translateY(-.8px) scale(.97,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-save .l{animation:pxi-draw .25s cubic-bezier(.23,1,.32,1) .3s both}[aria-pressed=true] .pxi-save .p{animation:pxi-pop .5s cubic-bezier(.34,1.56,.64,1)}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop{from{transform:scale(.6)}}}.pxi-save .r{transform-origin:50% 100%}.pxi-save .l{stroke-dasharray:1}";
  const shapes = "<g class=\"p\"><path class=\"r\" d=\"M4.75 6.75A4.25 4.25 0 0 1 9 2.5L15 2.5A4.25 4.25 0 0 1 19.25 6.75L19.25 19.27A1.3 1.3 0 0 1 17.21 20.34L12.91 17.38A1.6 1.6 0 0 0 11.09 17.38L6.79 20.34A1.3 1.3 0 0 1 4.75 19.27Z\"/><path class=\"l\" pathLength=\"1\" d=\"M9.25 7.25L14.75 7.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="save" {css} {shapes} {...props} />
