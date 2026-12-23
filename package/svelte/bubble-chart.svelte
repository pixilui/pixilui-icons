<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bubble-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bubble-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bubble-chart .b{animation:pxi-bubble-chart-b .64s calc(var(--i)*100ms)}@keyframes pxi-bubble-chart-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(2px) scale(.1)}28%{transform:translateY(3px) scale(.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-.5px) scale(1.28)}82%{transform:scale(.94)}100%{transform:translateY(0) scale(1)}}}";
  const shapes = "<path d=\"M3 3L3 17.5A3.5 3.5 0 0 0 6.5 21L21 21\"/><path class=\"b\" style=\"--i:0\" d=\"M6.9 14a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z\"/><path class=\"b\" style=\"--i:2\" d=\"M12.75 7.5a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z\"/><path class=\"b\" style=\"--i:1\" d=\"M15.9 15.5a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z\"/><path class=\"b\" style=\"--i:3\" d=\"M6.5 6.5a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bubble-chart" {css} {shapes} {...props} />
