<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-area-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-area-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-area-chart .l{animation:pxi-area-chart-l .85s}@keyframes pxi-area-chart-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.12)}32%{transform:scale(1,.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,1.12)}78%{transform:scale(1,.97)}}}.pxi-area-chart .l{transform-box:view-box;transform-origin:13px 16.75px}";
  const shapes = "<path d=\"M3.25 3L3.25 16.75A4 4 0 0 0 7.25 20.75L21 20.75\"/><path class=\"l\" d=\"M8.25 16.75A1 1 0 0 1 7.25 15.75L7.25 13.28A0.8 0.8 0 0 1 7.43 12.78L10.6 8.81A1 1 0 0 1 12.04 8.67L14.05 10.4A1 1 0 0 0 15.4 10.35L18.63 7.12A0.8 0.8 0 0 1 20 7.68L20 15.75A1 1 0 0 1 19 16.75Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="area-chart" {css} {shapes} {...props} />
