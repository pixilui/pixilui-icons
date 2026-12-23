<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-shortcuts{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-shortcuts *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shortcuts .k{animation:pxi-shortcuts-k .32s calc(var(--i)*80ms)}@keyframes pxi-shortcuts-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(1.8px) scale(.3)}65%{transform:translateY(-.4px) scale(1.2)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shortcuts .b{animation:pxi-shortcuts-bd .7s}@keyframes pxi-shortcuts-bd{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scale(.94) translateY(.6px)}65%{transform:scale(1.02)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-shortcuts .c{animation:pxi-shortcuts-c .6s}@keyframes pxi-shortcuts-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-25deg)}65%{transform:rotate(10deg)}}}.pxi-shortcuts .c{transform-origin:0 100%}";
  const shapes = "<path class=\"b\" d=\"M2.25 11.25A4.25 4.25 0 0 1 6.5 7L17.5 7A4.25 4.25 0 0 1 21.75 11.25L21.75 17.25A4.25 4.25 0 0 1 17.5 21.5L6.5 21.5A4.25 4.25 0 0 1 2.25 17.25Z\"/><path class=\"c\" d=\"M12 7V5.75A1.75 1.75 0 0 1 13.75 4H14.25A1.75 1.75 0 0 0 16 2.25\"/><path class=\"k\" style=\"--i:0\" d=\"M6.5 12L7.5 12\"/><path class=\"k\" style=\"--i:1\" d=\"M11.5 12L12.5 12\"/><path class=\"k\" style=\"--i:2\" d=\"M16.5 12L17.5 12\"/><path class=\"k\" style=\"--i:3\" d=\"M8 16.75L16 16.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="shortcuts" {css} {shapes} {...props} />
