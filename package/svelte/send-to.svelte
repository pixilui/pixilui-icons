<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-send-to{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-send-to *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=sent],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-send-to .p{animation:pxi-send-to-fly .55s}@keyframes pxi-send-to-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(7px,-7px);opacity:0}31%{transform:translate(-5.95px,5.95px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is([data-state=sent],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-send-to .c{animation:pxi-draw .3s cubic-bezier(.23,1,.32,1) .3s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-send-to .c{stroke-dasharray:1}";
  const shapes = "<g class=\"p\"><path d=\"M5.83 11.68A1.5 1.5 0 0 1 5.73 8.87L17.71 3.94A1.8 1.8 0 0 1 20.06 6.29L15.13 18.27A1.5 1.5 0 0 1 12.32 18.17L10.83 13.68A0.8 0.8 0 0 0 10.32 13.17Z\"/><path class=\"c\" pathLength=\"1\" d=\"M10.8 13.2L15.25 8.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="send-to" {css} {shapes} {...props} />
