<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-thread{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-thread *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-thread .l{animation:pxi-thread-l .85s}@keyframes pxi-thread-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-thread .b{animation:pxi-thread-b .85s}@keyframes pxi-thread-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(3px) scale(.7);opacity:0}38%{transform:translateX(3px) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}64%{transform:translateX(-1px) scale(1.03)}82%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-thread .a{animation:pxi-thread-a .85s}@keyframes pxi-thread-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-.3px)}52%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(-.5px)}84%{transform:none}}}.pxi-thread [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"a\" d=\"M3 5.75A3 3 0 0 1 6 2.75L18 2.75A3 3 0 0 1 21 5.75L21 7.75A3 3 0 0 1 18 10.75L6 10.75A3 3 0 0 1 3 7.75Z\"/><path class=\"l\" pathLength=\"1\" d=\"M6.5 10.75V15.25A2.5 2.5 0 0 0 9 17.75H10.25\"/><path class=\"b\" d=\"M10.25 16.75A2.75 2.75 0 0 1 13 14L18.25 14A2.75 2.75 0 0 1 21 16.75L21 18.5A2.75 2.75 0 0 1 18.25 21.25L13 21.25A2.75 2.75 0 0 1 10.25 18.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="thread" {css} {shapes} {...props} />
