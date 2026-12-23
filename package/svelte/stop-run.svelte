<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-stop-run{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-stop-run *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stop-run .s{animation:pxi-stop-run-s .6s}@keyframes pxi-stop-run-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(.45) rotate(90deg);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-stop-run .o{animation:pxi-redraw .7s linear}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-stop-run .o{stroke-dasharray:1}";
  const shapes = "<path class=\"o\" pathLength=\"1\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"s\" d=\"M8.5 10.4A1.9 1.9 0 0 1 10.4 8.5L13.6 8.5A1.9 1.9 0 0 1 15.5 10.4L15.5 13.6A1.9 1.9 0 0 1 13.6 15.5L10.4 15.5A1.9 1.9 0 0 1 8.5 13.6Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="stop-run" {css} {shapes} {...props} />
