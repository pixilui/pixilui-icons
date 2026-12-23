<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-mention{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-mention *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mention .t{animation:pxi-draw .6s cubic-bezier(.23,1,.32,1) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-mention .o{animation:pxi-pop0 .4s cubic-bezier(.34,1.56,.64,1) .1s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-mention .t{stroke-dasharray:1}";
  const shapes = "<path class=\"t\" pathLength=\"1\" d=\"M15.75 8.25V13A2.75 2.75 0 0 0 21.25 13V12A9.25 9.25 0 1 0 17.5 19.45\"/><path class=\"o\" d=\"M8.25 12a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="mention" {css} {shapes} {...props} />
