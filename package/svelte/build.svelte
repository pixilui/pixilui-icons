<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-build{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-build *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-build .h{animation:pxi-build-h .8s}@keyframes pxi-build-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:rotate(28deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(9deg)}80%{transform:rotate(-1.5deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-build .s{animation:pxi-build-s .8s}@keyframes pxi-build-s{0%,45%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}60%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}78%,to{stroke-dashoffset:-1;opacity:0}}}.pxi-build [pathLength]{stroke-dasharray:1}.pxi-build .h{transform-box:view-box;transform-origin:19.5px 19.5px}.pxi-build .s{opacity:0}";
  const shapes = "<g class=\"h\"><path d=\"M8.82 11.51L16.6 19.28A1.9 1.9 0 0 0 19.28 16.6L11.51 8.82\"/><path d=\"M1.39 11.43L8.11 4.72C9.67 3.16 11.72 2.52 13.84 3.09L14.62 3.3A0.6 0.6 0 0 1 14.83 4.36C13.48 5.28 12.85 6.06 12.49 7.12A4 4 0 0 1 11.58 8.75L5.14 15.18A1.3 1.3 0 0 1 3.3 15.18L1.39 13.27A1.3 1.3 0 0 1 1.39 11.43Z\"/></g><path class=\"s\" pathLength=\"1\" style=\"--i:0\" d=\"M3.1 16.6L.9 15.6\"/><path class=\"s\" pathLength=\"1\" style=\"--i:0\" d=\"M4.3 18.3L2.4 20.4\"/><path class=\"s\" pathLength=\"1\" style=\"--i:0\" d=\"M6.6 18.9L7 21.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="build" {css} {shapes} {...props} />
