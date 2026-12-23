<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sort-az{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sort-az *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort-az .a{animation:pxi-sort-az-a .95s}@keyframes pxi-sort-az-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(2.6px,5.6px) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateY(10.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(-1.4px,3px) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort-az .z{animation:pxi-sort-az-z .95s}@keyframes pxi-sort-az-z{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-1.4px,-5px) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:translateY(-10.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translate(1.6px,-3px) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sort-az .d{animation:pxi-sort-az-d .95s}@keyframes pxi-sort-az-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.4px)}88%{transform:none}}}";
  const shapes = "<path class=\"a\" d=\"M3.25 10L6.25 3.25L9.25 10M4.3 7.9H8.2\"/><path class=\"z\" d=\"M3.75 14H8.75L3.75 20.75H8.75\"/><path class=\"d\" d=\"M16.5 3.25L16.5 20M12.5 16.5L15.86 19.86A0.9 0.9 0 0 0 17.14 19.86L20.5 16.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sort-az" {css} {shapes} {...props} />
