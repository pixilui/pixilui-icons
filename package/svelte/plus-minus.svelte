<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-plus-minus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-plus-minus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plus-minus .a{animation:pxi-plus-minus-a .95s}@keyframes pxi-plus-minus-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(5.5px) rotate(90deg) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1.2px) rotate(180deg) scale(1.08)}82%{transform:rotate(180deg)}100%{transform:rotate(180deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-plus-minus .b{animation:pxi-plus-minus-b .95s}@keyframes pxi-plus-minus-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(-5.5px) scale(.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(1.2px) scale(1.15,1)}82%{transform:none}}}";
  const shapes = "<path class=\"a\" d=\"M12 3.5L12 13.5M7 8.5L17 8.5\"/><path class=\"b\" d=\"M7 19.5H17\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="plus-minus" {css} {shapes} {...props} />
