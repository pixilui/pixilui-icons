<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-minus-circle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-minus-circle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus-circle .s{animation:pxi-minus-circle-s .95s}@keyframes pxi-minus-circle-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:rotate(-52deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(40deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(-24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus-circle .r{animation:pxi-minus-circle-r .95s}@keyframes pxi-minus-circle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-.6px) scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateX(.6px) scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.05)}84%{transform:none}}}";
  const shapes = "<path class=\"r\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"s\" d=\"M8.1 12H15.9\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="minus-circle" {css} {shapes} {...props} />
