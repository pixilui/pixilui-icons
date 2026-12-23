<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cluster{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cluster *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cluster .r{animation:pxi-cluster-r 1s}@keyframes pxi-cluster-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-12deg) scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(130deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(117deg) scale(1)}92%{transform:rotate(120deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cluster .h{animation:pxi-cluster-h 1s}@keyframes pxi-cluster-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:scale(.78);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.06)}88%{transform:none}}}.pxi-cluster .r{transform-box:view-box;transform-origin:12px 12.9px}";
  const shapes = "<g class=\"r\"><path class=\"h\" d=\"M11.55 2.56A0.9 0.9 0 0 1 12.45 2.56L15.62 4.39A0.9 0.9 0 0 1 16.07 5.17L16.07 8.83A0.9 0.9 0 0 1 15.62 9.61L12.45 11.44A0.9 0.9 0 0 1 11.55 11.44L8.38 9.61A0.9 0.9 0 0 1 7.93 8.83L7.93 5.17A0.9 0.9 0 0 1 8.38 4.39Z\"/><path class=\"h\" d=\"M6.65 11.46A0.9 0.9 0 0 1 7.55 11.46L10.72 13.29A0.9 0.9 0 0 1 11.17 14.07L11.17 17.73A0.9 0.9 0 0 1 10.72 18.51L7.55 20.34A0.9 0.9 0 0 1 6.65 20.34L3.48 18.51A0.9 0.9 0 0 1 3.03 17.73L3.03 14.07A0.9 0.9 0 0 1 3.48 13.29Z\"/><path class=\"h\" d=\"M16.45 11.46A0.9 0.9 0 0 1 17.35 11.46L20.52 13.29A0.9 0.9 0 0 1 20.97 14.07L20.97 17.73A0.9 0.9 0 0 1 20.52 18.51L17.35 20.34A0.9 0.9 0 0 1 16.45 20.34L13.28 18.51A0.9 0.9 0 0 1 12.83 17.73L12.83 14.07A0.9 0.9 0 0 1 13.28 13.29Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cluster" {css} {shapes} {...props} />
