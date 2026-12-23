<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-heading{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-heading *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading .a{animation:pxi-heading-a .8s}@keyframes pxi-heading-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1.6px)}36%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading .b{animation:pxi-heading-b .8s}@keyframes pxi-heading-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(1.6px)}36%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateX(-.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-heading .l{animation:pxi-heading-l .8s}@keyframes pxi-heading-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,46%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}47%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}}.pxi-heading [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"a\" d=\"M5.5 4V20\"/><path class=\"b\" d=\"M18.5 4V20\"/><path class=\"l\" pathLength=\"1\" d=\"M5.5 12H18.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="heading" {css} {shapes} {...props} />
