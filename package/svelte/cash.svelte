<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cash{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cash *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cash .n{animation:pxi-cash-n .9s}@keyframes pxi-cash-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:skewY(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewY(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:skewY(2.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:skewY(-.7deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cash .c{animation:pxi-cash-c .9s}@keyframes pxi-cash-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(.22,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(1.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(.22,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.08,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cash .d{animation:pxi-cash-d .7s calc(var(--i)*160ms)}@keyframes pxi-cash-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1.8)}56%{transform:none}}}";
  const shapes = "<g class=\"n\"><path d=\"M2 9A3.5 3.5 0 0 1 5.5 5.5L18.5 5.5A3.5 3.5 0 0 1 22 9L22 15A3.5 3.5 0 0 1 18.5 18.5L5.5 18.5A3.5 3.5 0 0 1 2 15Z\"/><path class=\"c\" d=\"M9.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path class=\"d\" style=\"--i:0\" d=\"M5.45 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM5.75 12L5.76 12\"/><path class=\"d\" style=\"--i:1\" d=\"M17.95 12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM18.25 12L18.26 12\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cash" {css} {shapes} {...props} />
