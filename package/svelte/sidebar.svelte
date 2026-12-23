<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sidebar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sidebar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar .d{animation:pxi-sidebar-d .65s}@keyframes pxi-sidebar-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateX(-4px)}65%{transform:translateX(1px);animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar .i{animation:pxi-sidebar-i .65s calc(var(--i)*60ms)}@keyframes pxi-sidebar-i{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scaleX(0);opacity:0}65%{transform:scaleX(1.4);opacity:1}}}.pxi-sidebar .i{transform-origin:0 50%}";
  const shapes = "<path d=\"M2.25 8.25A4.75 4.75 0 0 1 7 3.5L17 3.5A4.75 4.75 0 0 1 21.75 8.25L21.75 15.75A4.75 4.75 0 0 1 17 20.5L7 20.5A4.75 4.75 0 0 1 2.25 15.75Z\"/><path class=\"d\" d=\"M9 3.5L9 20.5\"/><path class=\"i\" style=\"--i:0\" d=\"M5.1 7.75L6.25 7.75\"/><path class=\"i\" style=\"--i:1\" d=\"M5.1 10.75L6.25 10.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sidebar" {css} {shapes} {...props} />
