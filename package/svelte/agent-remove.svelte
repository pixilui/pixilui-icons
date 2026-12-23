<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-agent-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-remove .h{animation:pxi-agent-remove-h 1s}@keyframes pxi-agent-remove-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-1.4px) scale(.97,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(4.6px) scale(1.08,.5)}52%{transform:translateY(4.6px) scale(1.08,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.8px) scale(.98,1.05)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-remove .s{animation:pxi-agent-remove-s 1s}@keyframes pxi-agent-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateX(-5px) scale(1.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-5px) scale(1.4,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateX(.8px)}90%{transform:none}}}.pxi-agent-remove .h{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<g class=\"h\"><path d=\"M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25\"/><path class=\"a\" d=\"M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z\"/><path class=\"e\" d=\"M8.75 12.5V14.25M13.75 12.5V14.25\"/></g><path class=\"s\" d=\"M14.5 18H21.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="agent-remove" {css} {shapes} {...props} />
