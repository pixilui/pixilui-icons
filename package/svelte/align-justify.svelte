<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-align-justify{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-justify *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-justify .a{animation:pxi-align-justify-a .8s}@keyframes pxi-align-justify-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.8,1)}34%{transform:scale(.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.05,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-justify .b{animation:pxi-align-justify-b .8s}@keyframes pxi-align-justify-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-2px) scale(.5,1)}38%{transform:translateX(-2px) scale(.5,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.05,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-justify .c{animation:pxi-align-justify-c .8s}@keyframes pxi-align-justify-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(1.5px) scale(.68,1)}42%{transform:translateX(1.5px) scale(.68,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.05,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-justify .d{animation:pxi-align-justify-d .8s}@keyframes pxi-align-justify-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1px) scale(.4,1)}46%{transform:translateX(-1px) scale(.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(1.05,1)}90%{transform:none}}}";
  const shapes = "<path class=\"a\" d=\"M3 4.5L21 4.5\"/><path class=\"b\" d=\"M3 9.5L21 9.5\"/><path class=\"c\" d=\"M3 14.5L21 14.5\"/><path class=\"d\" d=\"M3 19.5L21 19.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="align-justify" {css} {shapes} {...props} />
