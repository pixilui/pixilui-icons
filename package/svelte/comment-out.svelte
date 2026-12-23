<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-comment-out{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comment-out *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-out .a{animation:pxi-comment-out-a .95s}@keyframes pxi-comment-out-a{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}19%{opacity:1}36%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-out .b{animation:pxi-comment-out-b .95s}@keyframes pxi-comment-out-b{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}35%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-out .l{animation:pxi-comment-out-l .95s}@keyframes pxi-comment-out-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-9px) scale(1.6,1)}22%{transform:translateX(-9px) scale(1.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(.8px) scale(.9,1)}74%{transform:none}}}.pxi-comment-out [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"a\" pathLength=\"1\" d=\"M3 19L7.5 5\"/><path class=\"b\" pathLength=\"1\" d=\"M8.25 19L12.75 5\"/><path class=\"l\" d=\"M15.5 12H21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="comment-out" {css} {shapes} {...props} />
