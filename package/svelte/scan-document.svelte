<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-scan-document{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scan-document *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scan-document .l{animation:pxi-scan-document-l .95s}@keyframes pxi-scan-document-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(-5.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(5.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:translateY(-.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scan-document .d{animation:pxi-scan-document-d .95s}@keyframes pxi-scan-document-d{0%,22%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:none}}}";
  const shapes = "<path d=\"M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8\"/><path d=\"M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8\"/><path d=\"M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16\"/><path d=\"M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16\"/><path class=\"d\" d=\"M7.5 9A2.25 2.25 0 0 1 9.75 6.75L14.25 6.75A2.25 2.25 0 0 1 16.5 9L16.5 15A2.25 2.25 0 0 1 14.25 17.25L9.75 17.25A2.25 2.25 0 0 1 7.5 15Z\"/><path class=\"l\" d=\"M3.5 12H20.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="scan-document" {css} {shapes} {...props} />
