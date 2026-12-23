<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-map{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-map *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-map .m{animation:pxi-map-m .85s}@keyframes pxi-map-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:skewY(-5deg) scale(.42,1.03)}36%{transform:skewY(-5deg) scale(.42,1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:skewY(2deg) scale(1.07,.98)}82%{transform:scale(.985,1)}}}.pxi-map .m{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"m\"><path d=\"M8.75 4L3.73 6.09A1.6 1.6 0 0 0 2.75 7.57L2.75 18.1A1.6 1.6 0 0 0 4.97 19.58L8.53 18.09A0.6 0.6 0 0 1 8.97 18.09L15.03 20.41A0.6 0.6 0 0 0 15.47 20.41L20.27 18.41A1.6 1.6 0 0 0 21.25 16.93L21.25 6.4A1.6 1.6 0 0 0 19.03 4.92L15.47 6.41A0.6 0.6 0 0 1 15.03 6.41L8.75 4\"/><path d=\"M8.75 4V18M15.25 6.5V20.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="map" {css} {shapes} {...props} />
