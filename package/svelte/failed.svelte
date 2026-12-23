<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-failed{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-failed *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-failed .x{animation:pxi-failed-x .6s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-failed-x{from{transform:rotate(-90deg) scale(.4)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-failed .p{animation:pxi-failed-shake .4s ease-in-out .35s}@keyframes pxi-failed-shake{20%{transform:translateX(-1.6px) rotate(-3deg)}40%{transform:translateX(1.4px) rotate(2deg)}60%{transform:translateX(-.9px)}80%{transform:translateX(.4px)}}[data-state=failed] .pxi-failed .o{animation:pxi-draw .45s cubic-bezier(.23,1,.32,1) both}[data-state=failed] .pxi-failed .x{animation:pxi-pop0 .4s cubic-bezier(.34,1.56,.64,1) .25s both}[data-state=failed] .pxi-failed .p{animation:pxi-failed-shake .4s ease-in-out .55s}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-failed .o{stroke-dasharray:1}";
  const shapes = "<g class=\"p\"><path class=\"o\" pathLength=\"1\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><g class=\"x\"><path d=\"M9 9L15 15M15 9L9 15\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="failed" {css} {shapes} {...props} />
