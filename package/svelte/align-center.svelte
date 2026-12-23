<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-align-center{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-center *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-center .a{animation:pxi-align-center-a .9s}@keyframes pxi-align-center-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-center .b{animation:pxi-align-center-b .9s}@keyframes pxi-align-center-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-center .c{animation:pxi-align-center-c .9s}@keyframes pxi-align-center-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(1.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(-1.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-center .d{animation:pxi-align-center-d .9s}@keyframes pxi-align-center-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(.4px)}}}";
  const shapes = "<path class=\"a\" d=\"M3 4.5L21 4.5\"/><path class=\"b\" d=\"M6.5 9.5L17.5 9.5\"/><path class=\"c\" d=\"M4.75 14.5L19.25 14.5\"/><path class=\"d\" d=\"M8 19.5L16 19.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="align-center" {css} {shapes} {...props} />
