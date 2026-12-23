<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-barcode-scan{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-barcode-scan *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode-scan .l{animation:pxi-barcode-scan-l 1.05s}@keyframes pxi-barcode-scan-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-6px) scale(.85,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateY(6px) scale(.85,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateY(-.6px)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode-scan .b{animation:pxi-barcode-scan-b .7s calc(var(--i)*50ms)}@keyframes pxi-barcode-scan-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1,.45);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:scale(1,1.25)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode-scan .f{animation:pxi-barcode-scan-f 1.05s}@keyframes pxi-barcode-scan-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.86);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.08)}80%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8\"/><path class=\"f\" d=\"M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8\"/><path class=\"f\" d=\"M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16\"/><path class=\"f\" d=\"M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16\"/><path class=\"b\" style=\"--i:0\" d=\"M7.5 8L7.5 16\"/><path class=\"b\" style=\"--i:1\" d=\"M10.5 8L10.5 16\"/><path class=\"b\" style=\"--i:2\" d=\"M13.5 8L13.5 16\"/><path class=\"b\" style=\"--i:3\" d=\"M16.5 8L16.5 16\"/><path class=\"l\" d=\"M2 12H22\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="barcode-scan" {css} {shapes} {...props} />
