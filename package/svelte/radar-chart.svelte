<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-radar-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-radar-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radar-chart .s{animation:pxi-radar-chart-s .85s}@keyframes pxi-radar-chart-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-36deg) scale(.4)}34%{transform:rotate(-36deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(5deg) scale(1.16)}82%{transform:rotate(-1deg) scale(.98)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-radar-chart .o{animation:pxi-radar-chart-o .85s}@keyframes pxi-radar-chart-o{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.03)}80%{transform:none}}}.pxi-radar-chart .s{transform-box:view-box;transform-origin:12px 12.5px}.pxi-radar-chart .o{transform-box:view-box;transform-origin:12px 12.5px}";
  const shapes = "<path class=\"o\" d=\"M11.29 2.76A1.2 1.2 0 0 1 12.71 2.76L21.04 8.82A1.2 1.2 0 0 1 21.48 10.16L18.29 19.96A1.2 1.2 0 0 1 17.15 20.79L6.85 20.79A1.2 1.2 0 0 1 5.71 19.96L2.52 10.16A1.2 1.2 0 0 1 2.96 8.82Z\"/><path class=\"s\" d=\"M11.22 6.24A0.9 0.9 0 0 1 12.55 6.44L15.56 11.06A0.9 0.9 0 0 1 15.7 11.58L15.56 16.13A0.9 0.9 0 0 1 14.37 16.96L10.13 15.5A0.9 0.9 0 0 1 9.72 15.21L6.56 11.24A0.9 0.9 0 0 1 6.69 9.99Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="radar-chart" {css} {shapes} {...props} />
