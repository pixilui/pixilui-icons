<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-hang-up{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hang-up *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hang-up .h{animation:pxi-hang-up-h .65s}@keyframes pxi-hang-up-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translate(1px,1.4px) rotate(-22deg)}60%{transform:rotate(8deg)}80%{transform:rotate(-2deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hang-up .x{animation:pxi-hang-up-x .5s cubic-bezier(.34,1.56,.64,1) .15s both}@keyframes pxi-hang-up-x{from{transform:rotate(-90deg) scale(0)}}}.pxi-hang-up .h{transform-origin:50% 50%}";
  const shapes = "<g class=\"h\"><path d=\"M5.25 3.25H7.4A1.75 1.75 0 0 1 9.06 4.45L10 7.3A1.75 1.75 0 0 1 9.55 9.1L8.1 10.5A13 13 0 0 0 13.5 15.9L14.9 14.45A1.75 1.75 0 0 1 16.7 14L19.55 14.94A1.75 1.75 0 0 1 20.75 16.6V18.75A2 2 0 0 1 18.75 20.75A15.5 15.5 0 0 1 3.25 5.25A2 2 0 0 1 5.25 3.25Z\"/></g><g class=\"x\"><path d=\"M16 3L21 8M21 3L16 8\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="hang-up" {css} {shapes} {...props} />
