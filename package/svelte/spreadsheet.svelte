<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-spreadsheet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-spreadsheet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spreadsheet .c{animation:pxi-spreadsheet-c .85s}@keyframes pxi-spreadsheet-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(2.2px)}38%{transform:translateX(2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spreadsheet .g{animation:pxi-spreadsheet-g .85s}@keyframes pxi-spreadsheet-g{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1.05)}60%{transform:scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(.99)}}}";
  const shapes = "<path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25ZM13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/><path class=\"g\" d=\"M8 12.75H16V18H8ZM8 15.4H16\"/><path class=\"c\" d=\"M12 12.75V18\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="spreadsheet" {css} {shapes} {...props} />
