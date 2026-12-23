<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-denied{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-denied *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=denied],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-denied .k{animation:pxi-denied-k .55s cubic-bezier(.34,1.56,.64,1)}@keyframes pxi-denied-k{from{transform:rotate(-120deg) scale(.3)}}:is([data-state=denied],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-denied .z{animation:pxi-draw .25s cubic-bezier(.55,0,1,.45) .3s both}:is([data-state=denied],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-denied .u{animation:pxi-denied-no .5s ease-in-out .35s}@keyframes pxi-denied-no{25%{transform:translateX(-1.2px)}50%{transform:translateX(1.1px)}75%{transform:translateX(-.5px)}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-denied .z{stroke-dasharray:1}";
  const shapes = "<g class=\"u\"><path d=\"M3 20.5C3 16.6 6.4 14 11 14H11.5\"/><path d=\"M6.75 6.75a4.25 4.25 0 1 1 8.5 0a4.25 4.25 0 1 1 -8.5 0Z\"/></g><g class=\"k\"><path d=\"M14 17.75a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z\"/><path class=\"z\" pathLength=\"1\" d=\"M15.2 15.2L20.3 20.3\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="denied" {css} {shapes} {...props} />
