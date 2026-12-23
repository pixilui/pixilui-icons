<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-barcode{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-barcode *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode .l{animation:pxi-barcode-l .95s}@keyframes pxi-barcode-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateY(6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-barcode .b{animation:pxi-barcode-b .56s calc(var(--i)*55ms)}@keyframes pxi-barcode-b{0%,24%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1,.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1,1.06)}90%{transform:none}}}";
  const shapes = "<path class=\"b\" style=\"--i:0\" d=\"M3.25 5L3.25 19\"/><path class=\"b\" style=\"--i:1\" d=\"M6.5 5L6.5 19\"/><path class=\"b\" style=\"--i:2\" d=\"M10.25 5L10.25 19\"/><path class=\"b\" style=\"--i:3\" d=\"M13.75 5L13.75 19\"/><path class=\"b\" style=\"--i:4\" d=\"M17.5 5L17.5 19\"/><path class=\"b\" style=\"--i:5\" d=\"M20.75 5L20.75 19\"/><path class=\"l\" d=\"M1.75 12H22.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="barcode" {css} {shapes} {...props} />
