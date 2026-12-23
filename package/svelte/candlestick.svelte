<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-candlestick{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-candlestick *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candlestick .a{animation:pxi-candlestick-a .9s}@keyframes pxi-candlestick-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candlestick .b{animation:pxi-candlestick-b .9s}@keyframes pxi-candlestick-b{0%,6%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candlestick .c{animation:pxi-candlestick-c .9s}@keyframes pxi-candlestick-c{0%,12%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(-2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateY(1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateY(-.3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}}}";
  const shapes = "<path class=\"a\" d=\"M5 5.5L5 9M3 10.2A1.2 1.2 0 0 1 4.2 9L5.8 9A1.2 1.2 0 0 1 7 10.2L7 15.8A1.2 1.2 0 0 1 5.8 17L4.2 17A1.2 1.2 0 0 1 3 15.8ZM5 17L5 21\"/><path class=\"b\" d=\"M12 2.5L12 5.5M10 6.7A1.2 1.2 0 0 1 11.2 5.5L12.8 5.5A1.2 1.2 0 0 1 14 6.7L14 11.8A1.2 1.2 0 0 1 12.8 13L11.2 13A1.2 1.2 0 0 1 10 11.8ZM12 13L12 17\"/><path class=\"c\" d=\"M19 6L19 9.5M17 10.7A1.2 1.2 0 0 1 18.2 9.5L19.8 9.5A1.2 1.2 0 0 1 21 10.7L21 13.8A1.2 1.2 0 0 1 19.8 15L18.2 15A1.2 1.2 0 0 1 17 13.8ZM19 15L19 18.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="candlestick" {css} {shapes} {...props} />
