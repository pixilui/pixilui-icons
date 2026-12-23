<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-disconnect{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-disconnect *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=disconnected],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-disconnect .a{animation:pxi-disconnect-a .6s}@keyframes pxi-disconnect-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translate(calc(var(--s)*2.2px),calc(var(--s)*2.2px))}70%{transform:translate(calc(var(--s)*-.4px),calc(var(--s)*-.4px))}}:is([data-state=disconnected],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-disconnect .k{animation:pxi-disconnect-k .45s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*60ms + 120ms) both}@keyframes pxi-disconnect-k{from{transform:scale(0) translateX(2px)}}}";
  const shapes = "<path class=\"a\" style=\"--s:1\" d=\"M6.65 10.63L4.71 12.58A4.75 4.75 0 0 0 11.42 19.29L13.37 17.35\"/><path class=\"a\" style=\"--s:-1\" d=\"M10.63 6.65L12.58 4.71A4.75 4.75 0 0 1 19.29 11.42L17.35 13.37\"/><path class=\"k\" style=\"--i:0\" d=\"M8 2.25L8.6 5\"/><path class=\"k\" style=\"--i:1\" d=\"M2.25 8L5 8.6\"/><path class=\"k\" style=\"--i:2\" d=\"M4 4L6 6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="disconnect" {css} {shapes} {...props} />
