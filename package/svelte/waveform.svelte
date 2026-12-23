<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-waveform{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-waveform *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-waveform .v{animation:pxi-waveform-v .6s calc(var(--i)*65ms)}@keyframes pxi-waveform-v{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:scale(1,.15)}30%{transform:scale(1,.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,1.35)}80%{transform:scale(1,.85)}100%{transform:scale(1)}}}";
  const shapes = "<path class=\"v\" style=\"--i:0\" d=\"M3 10.75L3 13.25\"/><path class=\"v\" style=\"--i:1\" d=\"M6 8L6 16\"/><path class=\"v\" style=\"--i:2\" d=\"M9 4.5L9 19.5\"/><path class=\"v\" style=\"--i:3\" d=\"M12 8.5L12 15.5\"/><path class=\"v\" style=\"--i:4\" d=\"M15 3L15 21\"/><path class=\"v\" style=\"--i:5\" d=\"M18 7L18 17\"/><path class=\"v\" style=\"--i:6\" d=\"M21 10.25L21 13.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="waveform" {css} {shapes} {...props} />
