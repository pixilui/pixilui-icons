<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-recycle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-recycle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-recycle .r{animation:pxi-recycle-r 1.1s}@keyframes pxi-recycle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-34deg) scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(386deg) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(354deg) scale(1)}100%{transform:rotate(360deg)}}}.pxi-recycle .r{transform-box:view-box;transform-origin:12px 13px}";
  const shapes = "<g class=\"r\"><path d=\"M8.4 7.6L10.5 4A1.75 1.75 0 0 1 13.5 4L16.2 8.6M16.9 5.4L16.4 8.9L13 8.3\"/><path d=\"M18.48 12.58L20.54 16.2A1.75 1.75 0 0 1 19.04 18.8L13.71 18.84M16.13 21.04L13.35 18.86L15.57 16.22\"/><path d=\"M9.12 18.82L4.96 18.8A1.75 1.75 0 0 1 3.46 16.2L6.09 11.56M2.97 12.56L6.25 11.24L7.43 14.48\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="recycle" {css} {shapes} {...props} />
