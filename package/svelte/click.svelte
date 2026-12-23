<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-click{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-click *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-click .c{animation:pxi-click-press .55s}@keyframes pxi-click-press{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translate(-1.4px,-1.4px) scale(.86)}65%{transform:translate(.3px,.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-click .w{animation:pxi-click-ring .5s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms + 150ms) both}@keyframes pxi-click-ring{from{transform:scale(.4);opacity:0}}}.pxi-click .w{transform-box:view-box;transform-origin:8.5px 8.5px}";
  const shapes = "<path class=\"c\" d=\"M10.87 12.91A1.6 1.6 0 0 1 12.91 10.87L18.99 13.02A1.17 1.17 0 0 1 19.07 15.2L16.75 16.24A1 1 0 0 0 16.24 16.75L15.2 19.07A1.17 1.17 0 0 1 13.02 18.99Z\"/><path class=\"w\" style=\"--i:0\" d=\"M7.39 11.55A3.25 3.25 0 1 1 11.55 7.39\"/><path class=\"w\" style=\"--i:1\" d=\"M6.88 14.54A6.25 6.25 0 1 1 14.54 6.88\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="click" {css} {shapes} {...props} />
