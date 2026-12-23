<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-slider{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-slider *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-slider .k{animation:pxi-slider-k 1s}@keyframes pxi-slider-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-8.6px) scale(.9)}34%{transform:translateX(-8.6px) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(3px) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.4px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-slider .a{animation:pxi-slider-a 1s}@keyframes pxi-slider-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.05,1)}34%{transform:scale(.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.34,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(.96,1)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-slider .b{animation:pxi-slider-b 1s}@keyframes pxi-slider-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(3.2,1)}34%{transform:scale(3.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(1.1,1)}95%{transform:none}}}.pxi-slider .a{transform-box:view-box;transform-origin:2.5px 12px}.pxi-slider .b{transform-box:view-box;transform-origin:21.5px 12px}";
  const shapes = "<path class=\"a\" d=\"M2.5 12H11.25\"/><path class=\"k\" d=\"M11.25 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0Z\"/><path class=\"b\" d=\"M17.75 12H21.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="slider" {css} {shapes} {...props} />
