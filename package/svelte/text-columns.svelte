<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-text-columns{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-columns *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-columns .a{animation:pxi-text-columns-a .56s calc(var(--i)*60ms)}@keyframes pxi-text-columns-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:scale(0,1)}42%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.1,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-columns .b{animation:pxi-text-columns-b .56s calc(var(--i)*60ms)}@keyframes pxi-text-columns-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:scale(0,1)}42%{transform:scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.1,1)}100%{transform:scale(1)}}}";
  const shapes = "<path class=\"a\" style=\"--i:0\" d=\"M3 4.5L10 4.5\"/><path class=\"a\" style=\"--i:1\" d=\"M3 9.5L10 9.5\"/><path class=\"a\" style=\"--i:2\" d=\"M3 14.5L10 14.5\"/><path class=\"a\" style=\"--i:3\" d=\"M3 19.5L10 19.5\"/><path class=\"b\" style=\"--i:3\" d=\"M14 4.5L21 4.5\"/><path class=\"b\" style=\"--i:4\" d=\"M14 9.5L21 9.5\"/><path class=\"b\" style=\"--i:5\" d=\"M14 14.5L21 14.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="text-columns" {css} {shapes} {...props} />
