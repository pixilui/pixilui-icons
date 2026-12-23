<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-product-hunt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-product-hunt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-product-hunt .g{animation:pxi-brand-product-hunt-g .95s}@keyframes pxi-brand-product-hunt-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1.4px) scale(1.04,.92);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(.5px) scale(1.04,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}}.pxi-brand-product-hunt .g{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-product-hunt path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-product-hunt path{fill:#DA552F}";
  const shapes = "<g class=\"g\"><path class=\"a\" d=\"M13.34 9H10.5V12H13.34A1.5 1.5 0 1 0 13.34 9M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2M13.34 14H10.5V17H8.5V7H13.34A3.5 3.5 0 1 1 13.34 14\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-product-hunt" {css} {shapes} {...props} />
