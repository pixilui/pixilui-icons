<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-autonomy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-autonomy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autonomy .k{animation:pxi-autonomy-k .75s calc(var(--i)*90ms)}@keyframes pxi-autonomy-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scaleY(1.4)}46%{transform:translateX(calc(var(--d)*6px)) scaleY(1.4);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}72%{transform:translateX(calc(var(--d)*-1.2px))}}}";
  const shapes = "<path d=\"M3 5.5H9M15 5.5H21M3 12H11.25M16 12H21M3 18.5H7M13 18.5H21\"/><path class=\"k\" style=\"--i:0;--d:1\" d=\"M9 3.25L9 7.75\"/><path class=\"k\" style=\"--i:1;--d:-1\" d=\"M16 9.75L16 14.25\"/><path class=\"k\" style=\"--i:2;--d:1\" d=\"M7 16.25L7 20.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="autonomy" {css} {shapes} {...props} />
