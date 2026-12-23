<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-share{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-share *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-share .n{animation:pxi-pop0 .4s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms + min(var(--i), 1)*180ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-share .l{animation:pxi-draw .26s cubic-bezier(.23,1,.32,1) .12s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-share .l{stroke-dasharray:1}";
  const shapes = "<path class=\"n\" style=\"--i:0\" d=\"M3 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path class=\"l\" pathLength=\"1\" style=\"--i:0\" d=\"M8.2 10.75L15.3 7.1\"/><path class=\"l\" pathLength=\"1\" style=\"--i:1\" d=\"M8.2 13.25L15.3 16.9\"/><path class=\"n\" style=\"--i:1\" d=\"M15 5.85a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path class=\"n\" style=\"--i:2\" d=\"M15 18.15a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="share" {css} {shapes} {...props} />
