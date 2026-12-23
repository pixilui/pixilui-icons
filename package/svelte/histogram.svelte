<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-histogram{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-histogram *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-histogram .b{animation:pxi-histogram-b .6s calc(var(--i)*80ms)}@keyframes pxi-histogram-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(1,.05)}28%{transform:scale(1,.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1,1.25)}82%{transform:scale(1,.95)}100%{transform:scale(1)}}}.pxi-histogram .b{transform-box:view-box;transform-origin:12px 17.5px}";
  const shapes = "<path d=\"M3 21H21\"/><path class=\"b\" style=\"--i:0\" d=\"M4.5 17.5L4.5 14.5\"/><path class=\"b\" style=\"--i:1\" d=\"M8.25 17.5L8.25 8\"/><path class=\"b\" style=\"--i:2\" d=\"M12 17.5L12 3.5\"/><path class=\"b\" style=\"--i:3\" d=\"M15.75 17.5L15.75 7\"/><path class=\"b\" style=\"--i:4\" d=\"M19.5 17.5L19.5 13\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="histogram" {css} {shapes} {...props} />
