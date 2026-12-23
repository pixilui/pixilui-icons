<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-overlays{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-overlays *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-overlays .w{animation:pxi-overlays-open .6s}@keyframes pxi-overlays-open{0%{transform:translateY(2px) scale(.82);opacity:.4;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}55%{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-overlays .d{animation:pxi-overlays-d .35s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*70ms + 180ms) both}@keyframes pxi-overlays-d{from{transform:scale(0)}}}";
  const shapes = "<g class=\"w\"><path d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16ZM3 9H21\"/><path class=\"d\" style=\"--i:0\" d=\"M5.95 6.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.25 6.1L6.26 6.1\"/><path class=\"d\" style=\"--i:1\" d=\"M8.7 6.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 6.1L9.01 6.1\"/><path class=\"d\" style=\"--i:2\" d=\"M11.45 6.1a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM11.75 6.1L11.76 6.1\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="overlays" {css} {shapes} {...props} />
