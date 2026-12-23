<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-swipe{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-swipe *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swipe .f{animation:pxi-swipe-f 1.05s}@keyframes pxi-swipe-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-11px)}34%{transform:translateX(-11px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(1.4px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swipe .a{animation:pxi-swipe-a 1.05s}@keyframes pxi-swipe-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(0,1)}38%{transform:scale(0,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.08,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swipe .b{animation:pxi-swipe-b 1.05s}@keyframes pxi-swipe-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-3px) scale(0,1)}46%{transform:translateX(-3px) scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(.8px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swipe .c{animation:pxi-swipe-c 1.05s}@keyframes pxi-swipe-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-3px) scale(0,1)}52%{transform:translateX(-3px) scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateX(.8px)}95%{transform:none}}}.pxi-swipe .a{transform-box:view-box;transform-origin:2px 12px}.pxi-swipe .b{transform-box:view-box;transform-origin:11px 6.75px}.pxi-swipe .c{transform-box:view-box;transform-origin:11px 17.25px}";
  const shapes = "<path class=\"f\" d=\"M13.25 12a4 4 0 1 1 8 0a4 4 0 1 1 -8 0Z\"/><path class=\"a\" d=\"M2 12H9.75\"/><path class=\"b\" d=\"M6 6.75H11\"/><path class=\"c\" d=\"M6 17.25H11\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="swipe" {css} {shapes} {...props} />
