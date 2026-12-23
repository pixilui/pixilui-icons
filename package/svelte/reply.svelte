<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-reply{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-reply *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reply .h{animation:pxi-reply-h .8s}@keyframes pxi-reply-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateX(-3px);opacity:0}17%,34%{transform:translateX(9px) scale(.8);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(7px);opacity:1}54%{transform:translateX(-1.6px) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translateX(.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-reply .l{animation:pxi-reply-l .8s}@keyframes pxi-reply-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}48%{stroke-dashoffset:0;opacity:1}}}.pxi-reply [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"h\" d=\"M8.5 4L3.71 8.79A1 1 0 0 0 3.71 10.21L8.5 15\"/><path class=\"l\" pathLength=\"1\" d=\"M21 20V17.25A7.75 7.75 0 0 0 13.25 9.5H3.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="reply" {css} {shapes} {...props} />
