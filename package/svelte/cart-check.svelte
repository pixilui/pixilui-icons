<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cart-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cart-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cart-check .c{animation:pxi-cart-check-c .95s}@keyframes pxi-cart-check-c{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateX(7px) skewX(-8deg);opacity:0}19%,22%{transform:translateX(-8px) skewX(-10deg);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{opacity:1}50%{transform:translateX(1.4px) skewX(7deg)}66%{transform:translateX(-.3px) skewX(-2deg)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cart-check .k{animation:pxi-cart-check-k .95s}@keyframes pxi-cart-check-k{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}8%{stroke-dashoffset:-1;opacity:1}8.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}}.pxi-cart-check [pathLength]{stroke-dasharray:1}.pxi-cart-check .c{transform-box:view-box;transform-origin:9.5px 20.25px}";
  const shapes = "<g class=\"c\"><path d=\"M2 3H3.4A1.75 1.75 0 0 1 5.1 4.4L7 14.4A2.5 2.5 0 0 0 9.45 16.4H17.2A2.5 2.5 0 0 0 19.6 14.5L20.6 10.75M5.6 6.9H9\"/><path d=\"M9.2 20.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9.5 20.25L9.51 20.25M16.95 20.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.25 20.25L17.26 20.25\"/></g><path class=\"k\" pathLength=\"1\" d=\"M12.15 6.45L14.44 8.65A0.4 0.4 0 0 0 15.02 8.62L19.35 3.35\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cart-check" {css} {shapes} {...props} />
