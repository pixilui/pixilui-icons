<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-merge{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-merge *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-merge .a{animation:pxi-arrow-merge-a .9s}@keyframes pxi-arrow-merge-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}19%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-merge .b{animation:pxi-arrow-merge-b .9s}@keyframes pxi-arrow-merge-b{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}19%{opacity:1}44%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-merge .h{animation:pxi-arrow-merge-h .9s}@keyframes pxi-arrow-merge-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-10px);opacity:0}19%,38%{transform:translateY(9px) scale(1,.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}62%{transform:translateY(-2.2px) scale(1,1.08)}82%{transform:translateY(.3px)}}}.pxi-arrow-merge [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"a\" pathLength=\"1\" d=\"M5 21.25C5 14.5 12 15.5 12 9.5\"/><path class=\"b\" pathLength=\"1\" d=\"M19 21.25C19 14.5 12 15.5 12 9.5\"/><g class=\"h\"><path d=\"M12 9.5L12 3.5M7.75 7.25L11.36 3.64A0.9 0.9 0 0 1 12.64 3.64L16.25 7.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-merge" {css} {shapes} {...props} />
