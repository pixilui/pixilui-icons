<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-footer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-footer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footer .f{animation:pxi-footer-f 1.1s}@keyframes pxi-footer-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(7px);opacity:0}32%{transform:translateY(8px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{opacity:1}62%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footer .a{animation:pxi-footer-a 1.1s}@keyframes pxi-footer-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(9px)}32%{transform:translateY(9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-.8px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footer .b{animation:pxi-footer-b 1.1s}@keyframes pxi-footer-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(9px)}32%{transform:translateY(9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-.8px)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-footer .c{animation:pxi-footer-c 1.1s}@keyframes pxi-footer-c{0%,48%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:scale(1,1.2)}92%{transform:none}}}.pxi-footer .c{transform-box:view-box;transform-origin:12px 15.5px}";
  const shapes = "<path class=\"a\" d=\"M5 3H19\"/><path class=\"b\" d=\"M5 7.5H14.5\"/><g class=\"f\"><path d=\"M2.25 15.25A3.5 3.5 0 0 1 5.75 11.75L18.25 11.75A3.5 3.5 0 0 1 21.75 15.25L21.75 17.25A4.5 4.5 0 0 1 17.25 21.75L6.75 21.75A4.5 4.5 0 0 1 2.25 17.25Z\"/><path class=\"c\" d=\"M7 15.5V18M12 15.5V18M17 15.5V18\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="footer" {css} {shapes} {...props} />
