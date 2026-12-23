<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-aspect-ratio{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-aspect-ratio *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-aspect-ratio .f{animation:pxi-aspect-ratio-f 1s}@keyframes pxi-aspect-ratio-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.55,1.18)}34%{transform:scale(.55,1.18);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1.08,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(.99,1.02)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-aspect-ratio .a{animation:pxi-aspect-ratio-a 1s}@keyframes pxi-aspect-ratio-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(4.4px,-1.4px)}34%{transform:translate(4.4px,-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-.8px,1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-aspect-ratio .b{animation:pxi-aspect-ratio-b 1s}@keyframes pxi-aspect-ratio-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-4.4px,1.4px)}34%{transform:translate(-4.4px,1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(.8px,-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M2.25 8.5A4.25 4.25 0 0 1 6.5 4.25L17.5 4.25A4.25 4.25 0 0 1 21.75 8.5L21.75 15.5A4.25 4.25 0 0 1 17.5 19.75L6.5 19.75A4.25 4.25 0 0 1 2.25 15.5Z\"/><path class=\"a\" d=\"M6 11L6 9A1 1 0 0 1 7 8L9 8\"/><path class=\"b\" d=\"M18 13L18 15A1 1 0 0 1 17 16L15 16\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="aspect-ratio" {css} {shapes} {...props} />
