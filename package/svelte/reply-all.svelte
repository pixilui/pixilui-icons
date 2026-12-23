<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-reply-all{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-reply-all *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reply-all .l{animation:pxi-reply-all-l .85s}@keyframes pxi-reply-all-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reply-all .b{animation:pxi-reply-all-b .85s}@keyframes pxi-reply-all-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(-2px);opacity:0}17%,30%{transform:translateX(7px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{opacity:1}50%{transform:translateX(-1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateX(.3px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reply-all .a{animation:pxi-reply-all-a .85s}@keyframes pxi-reply-all-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(-3px);opacity:0}15%,40%{transform:translateX(7px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}66%{transform:translateX(-1px)}86%{transform:translateX(.2px)}}}.pxi-reply-all [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"a\" d=\"M7.25 4.5L2.71 9.04A1 1 0 0 0 2.71 10.46L7.25 15\"/><path class=\"b\" d=\"M12.25 4.5L7.71 9.04A1 1 0 0 0 7.71 10.46L12.25 15\"/><path class=\"l\" pathLength=\"1\" d=\"M21.75 19.5V17.5A7.75 7.75 0 0 0 14 9.75H7.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="reply-all" {css} {shapes} {...props} />
