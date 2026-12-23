<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-trend-up{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-trend-up *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trend-up .l{animation:pxi-trend-up-l .85s}@keyframes pxi-trend-up-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trend-up .h{animation:pxi-trend-up-h .85s}@keyframes pxi-trend-up-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translate(3px,-3px);opacity:0}15%,44%{transform:translate(-4px,4px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{opacity:1}60%{transform:translate(1.3px,-1.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translate(-.3px,0.3px)}}}.pxi-trend-up [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"l\" pathLength=\"1\" d=\"M2.25 17.5L8.18 11.57A0.8 0.8 0 0 1 9.32 11.57L12.43 14.68A0.8 0.8 0 0 0 13.57 14.68L21 7.25\"/><path class=\"h\" d=\"M15.5 6.75L20.5 6.75A1 1 0 0 1 21.5 7.75L21.5 12.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="trend-up" {css} {shapes} {...props} />
