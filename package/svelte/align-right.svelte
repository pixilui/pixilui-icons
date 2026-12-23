<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-align-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-right .a{animation:pxi-align-right-a .8s}@keyframes pxi-align-right-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-.8px)}40%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateX(-.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-right .b{animation:pxi-align-right-b .8s}@keyframes pxi-align-right-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(-5.5px)}38%{transform:translateX(-5.5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(.9px) scale(.96,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-right .c{animation:pxi-align-right-c .8s}@keyframes pxi-align-right-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateX(-2.4px)}42%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateX(.9px) scale(.96,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-right .d{animation:pxi-align-right-d .8s}@keyframes pxi-align-right-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateX(-8px)}46%{transform:translateX(-8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateX(.9px) scale(.94,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateX(-.2px)}}}";
  const shapes = "<path class=\"a\" d=\"M3 4.5L21 4.5\"/><path class=\"b\" d=\"M10 9.5L21 9.5\"/><path class=\"c\" d=\"M6 14.5L21 14.5\"/><path class=\"d\" d=\"M13 19.5L21 19.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="align-right" {css} {shapes} {...props} />
