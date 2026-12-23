<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-paint-bucket{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-paint-bucket *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paint-bucket .b{animation:pxi-paint-bucket-b .9s}@keyframes pxi-paint-bucket-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:rotate(15deg)}42%{transform:rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(.6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paint-bucket .l{animation:pxi-paint-bucket-l .9s}@keyframes pxi-paint-bucket-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-13deg)}42%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-3deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-paint-bucket .d{animation:pxi-paint-bucket-d .9s}@keyframes pxi-paint-bucket-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(4px);opacity:0}19%,30%{transform:translate(.6px,-2.6px) scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translate(.6px,-2.2px) scale(.7);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.8px) scale(1.2,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateY(-.2px) scale(.96,1.05)}}}.pxi-paint-bucket .b{transform-box:view-box;transform-origin:11px 21px}.pxi-paint-bucket .l{transform-box:view-box;transform-origin:11px 13.25px}.pxi-paint-bucket .d{transform-box:view-box;transform-origin:21px 16.75px}";
  const shapes = "<g class=\"b\"><path d=\"M9.76 5.24A1.4 1.4 0 0 1 11.74 5.24L18.26 11.76A1.4 1.4 0 0 1 18.26 13.74L13.26 18.74A3.2 3.2 0 0 1 8.74 18.74L4.76 14.76A3.2 3.2 0 0 1 4.76 10.24Z\"/><path class=\"l\" d=\"M3.6 13.25H18.2\"/><path d=\"M7.75 2L13.25 7.5\"/></g><path class=\"d\" d=\"M21 16.75C21.9 18 22.4 18.9 22.4 19.6A1.4 1.4 0 0 1 19.6 19.6C19.6 18.9 20.1 18 21 16.75Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="paint-bucket" {css} {shapes} {...props} />
