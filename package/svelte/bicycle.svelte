<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bicycle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bicycle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bicycle .b{animation:pxi-bicycle-b 1.05s}@keyframes pxi-bicycle-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(-1.6px) rotate(3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translate(1px,-1.6px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translate(1.2px,.4px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateX(.4px) rotate(-2deg)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bicycle .u{animation:pxi-bicycle-u 1.05s}@keyframes pxi-bicycle-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:rotate(310deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bicycle .v{animation:pxi-bicycle-v 1.05s}@keyframes pxi-bicycle-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:rotate(310deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:rotate(360deg)}}}.pxi-bicycle .b{transform-box:view-box;transform-origin:12px 16px}.pxi-bicycle .u{transform-box:view-box;transform-origin:5.75px 16px}.pxi-bicycle .v{transform-box:view-box;transform-origin:18.25px 16px}";
  const shapes = "<g class=\"b\"><g class=\"u\"><path d=\"M2.15 16a3.6 3.6 0 1 1 7.2 0a3.6 3.6 0 1 1 -7.2 0Z\"/><path d=\"M5.75 16V14.6\"/></g><g class=\"v\"><path d=\"M14.65 16a3.6 3.6 0 1 1 7.2 0a3.6 3.6 0 1 1 -7.2 0Z\"/><path d=\"M18.25 16V14.6\"/></g><path d=\"M5.75 16L9 9.5H15.4L11.75 16H5.75M9.5 9L11.75 16M18.25 16L14.75 5.75H17.25M7.75 7H10.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bicycle" {css} {shapes} {...props} />
