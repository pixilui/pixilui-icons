<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-lighthouse{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-lighthouse *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lighthouse .a{animation:pxi-lighthouse-a 1.1s}@keyframes pxi-lighthouse-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.05,1.4)}17%,46%{transform:scale(.05,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.3,1.15)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lighthouse .b{animation:pxi-lighthouse-b 1.1s}@keyframes pxi-lighthouse-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.3,1.15)}34%{transform:scale(1.3,1.15);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:scale(.05,1.4)}62%{transform:scale(.05,1.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.12,1)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-lighthouse .t{animation:pxi-lighthouse-t 1.1s}@keyframes pxi-lighthouse-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(.99,1.03)}54%{transform:none}}}.pxi-lighthouse .a{transform-box:view-box;transform-origin:6.75px 7.25px}.pxi-lighthouse .b{transform-box:view-box;transform-origin:17.25px 7.25px}.pxi-lighthouse .t{transform-box:view-box;transform-origin:12px 21.25px}";
  const shapes = "<path class=\"t\" d=\"M8.5 21.25L9.75 9.5H14.25L15.5 21.25ZM9.75 9.5V6.75A2.25 2.25 0 0 1 14.25 6.75V9.5M8.25 9.5H15.75M9.3 14.5H14.7\"/><path d=\"M6 21.25H18\"/><path class=\"a\" d=\"M6.75 6.75L3 5.5M6.75 8.25H3\"/><path class=\"b\" d=\"M17.25 6.75L21 5.5M17.25 8.25H21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="lighthouse" {css} {shapes} {...props} />
