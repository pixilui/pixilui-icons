<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-copy-link{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-copy-link *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){.pxi-copy-link .x,.pxi-copy-link .y{transition:opacity .18s,scale .32s cubic-bezier(.34,1.56,.64,1),rotate .32s cubic-bezier(.34,1.56,.64,1)}.pxi-copy-link .y,[data-state=copied] .pxi-copy-link .x{scale:.3;rotate:-60deg}[data-state=copied] .pxi-copy-link .y{scale:1;rotate:0deg;animation:pxi-draw .32s cubic-bezier(.23,1,.32,1) .1s both,pxi-pop .5s cubic-bezier(.34,1.56,.64,1) .1s both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-copy-link .n{animation:pxi-copy-link-fly .5s}@keyframes pxi-copy-link-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(6px,-6px);opacity:0}31%{transform:translate(-5.1px,5.1px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop{from{transform:scale(.6)}}}.pxi-copy-link .y,[data-state=copied] .pxi-copy-link .x{opacity:0}[data-state=copied] .pxi-copy-link .y{opacity:1}.pxi-copy-link .y{stroke-dasharray:1}";
  const shapes = "<g class=\"x\"><path d=\"M10.75 4L8 4A5 5 0 0 0 3 9L3 16A5 5 0 0 0 8 21L15 21A5 5 0 0 0 20 16L20 13.25\"/><path class=\"n\" d=\"M11.25 12.75L20.5 3.5M15 3.25L19.75 3.25A1 1 0 0 1 20.75 4.25L20.75 9\"/></g><path class=\"y\" pathLength=\"1\" d=\"M5 13L9.5 17.5L19 7\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="copy-link" {css} {shapes} {...props} />
