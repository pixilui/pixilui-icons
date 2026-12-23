<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ring-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ring-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring-chart .a{animation:pxi-ring-chart-a .95s}@keyframes pxi-ring-chart-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(366deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(358deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring-chart .b{animation:pxi-ring-chart-b .95s}@keyframes pxi-ring-chart-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(367deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(358deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring-chart .c{animation:pxi-ring-chart-c .95s}@keyframes pxi-ring-chart-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(368deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:rotate(359deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ring-chart .o{animation:pxi-ring-chart-o .95s}@keyframes pxi-ring-chart-o{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.7)}56%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1.1)}94%{transform:none}}}.pxi-ring-chart .a{transform-box:view-box;transform-origin:12px 12px}.pxi-ring-chart .b{transform-box:view-box;transform-origin:12px 12px}.pxi-ring-chart .c{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"a\"><path d=\"M13.48 3.63A8.5 8.5 0 0 1 16.88 18.96\"/></g><g class=\"b\"><path d=\"M14.2 20.21A8.5 8.5 0 0 1 3.79 14.2\"/></g><g class=\"c\"><path d=\"M3.53 11.26A8.5 8.5 0 0 1 10.52 3.63\"/></g><path class=\"o\" d=\"M8.75 12a3.25 3.25 0 1 1 6.5 0a3.25 3.25 0 1 1 -6.5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ring-chart" {css} {shapes} {...props} />
