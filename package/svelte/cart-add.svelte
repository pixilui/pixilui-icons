<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cart-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cart-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cart-add .s{animation:pxi-cart-add-s .85s}@keyframes pxi-cart-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(5px) scale(.4);opacity:0}19%{transform:translateY(-9px) rotate(-90deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{opacity:1}48%{transform:translateY(1.6px) rotate(0deg) scale(1.1,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.7px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cart-add .t{animation:pxi-cart-add-t .85s}@keyframes pxi-cart-add-t{0%,42%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(1.2px) scale(1.02,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.4px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cart-add .w{animation:pxi-cart-add-w .85s}@keyframes pxi-cart-add-w{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.2,.8)}76%{transform:none}}}.pxi-cart-add .t{transform-box:view-box;transform-origin:13px 19px}";
  const shapes = "<g class=\"t\"><path d=\"M1.9 3H2.9A1.9 1.9 0 0 1 4.75 4.5L6.55 13.6A3 3 0 0 0 9.5 16H16.9A3 3 0 0 0 19.8 13.7L20.8 8.75\"/></g><path class=\"w\" d=\"M7.75 20.1a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z\"/><path class=\"w\" d=\"M15.95 20.1a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z\"/><path class=\"s\" d=\"M13 4.6L13 10.6M10 7.6L16 7.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cart-add" {css} {shapes} {...props} />
