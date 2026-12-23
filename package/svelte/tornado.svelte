<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-tornado{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tornado *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tornado .l{animation:pxi-tornado-l .76s calc(var(--i)*60ms)}@keyframes pxi-tornado-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:translateX(3px) scale(.75,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateX(-4px) scale(1.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(2.6px) scale(.85,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}";
  const shapes = "<path class=\"l\" style=\"--i:0\" d=\"M3 3.75H21\"/><path class=\"l\" style=\"--i:1\" d=\"M5.5 8H18.5\"/><path class=\"l\" style=\"--i:2\" d=\"M9 12.25H18\"/><path class=\"l\" style=\"--i:3\" d=\"M11 16.5H16.25\"/><path class=\"l\" style=\"--i:4\" d=\"M11.5 20.75H13.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="tornado" {css} {shapes} {...props} />
