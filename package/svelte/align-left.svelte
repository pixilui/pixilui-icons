<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-align-left{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-align-left *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-left .a{animation:pxi-align-left-a .8s}@keyframes pxi-align-left-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(.8px)}40%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateX(.1px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-left .b{animation:pxi-align-left-b .8s}@keyframes pxi-align-left-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateX(5.5px)}38%{transform:translateX(5.5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(-.9px) scale(.96,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-left .c{animation:pxi-align-left-c .8s}@keyframes pxi-align-left-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateX(2.4px)}42%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translateX(-.9px) scale(.96,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-align-left .d{animation:pxi-align-left-d .8s}@keyframes pxi-align-left-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:translateX(8px)}46%{transform:translateX(8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateX(-.9px) scale(.94,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateX(.2px)}}}";
  const shapes = "<path class=\"a\" d=\"M3 4.5L21 4.5\"/><path class=\"b\" d=\"M3 9.5L14 9.5\"/><path class=\"c\" d=\"M3 14.5L18 14.5\"/><path class=\"d\" d=\"M3 19.5L11 19.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="align-left" {css} {shapes} {...props} />
