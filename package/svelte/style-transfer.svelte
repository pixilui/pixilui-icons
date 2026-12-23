<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-style-transfer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-style-transfer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-style-transfer .m{animation:pxi-style-transfer-m 1.1s}@keyframes pxi-style-transfer-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-7.4px)}38%{transform:translateX(-7.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(1px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-style-transfer .b{animation:pxi-style-transfer-b 1.1s}@keyframes pxi-style-transfer-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:scale(1,-1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1,-.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-style-transfer .a{animation:pxi-style-transfer-a 1.1s}@keyframes pxi-style-transfer-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.12,1)}38%{transform:scale(.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.08,1)}86%{transform:none}}}.pxi-style-transfer .a{transform-box:view-box;transform-origin:3px 12px}";
  const shapes = "<path class=\"f\" d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path class=\"m\" d=\"M12 3V21\"/><path class=\"a\" d=\"M3 9.75H12M3 14.5H12\"/><path class=\"b\" d=\"M12 9C13.5 6.9 15 6.9 16.5 9C18 11.1 19.5 11.1 21 9M12 15C13.5 12.9 15 12.9 16.5 15C18 17.1 19.5 17.1 21 15\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="style-transfer" {css} {shapes} {...props} />
