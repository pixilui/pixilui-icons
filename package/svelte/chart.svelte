<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chart .b{animation:pxi-chart-up .45s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms) both}@keyframes pxi-chart-up{from{transform:scaleY(0)}}}.pxi-chart .b{transform-origin:50% 100%}";
  const shapes = "<path d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path class=\"b\" style=\"--i:0\" d=\"M8 16.75L8 11\"/><path class=\"b\" style=\"--i:1\" d=\"M12 16.75L12 7.25\"/><path class=\"b\" style=\"--i:2\" d=\"M16 16.75L16 13.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="chart" {css} {shapes} {...props} />
