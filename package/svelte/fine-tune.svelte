<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-fine-tune{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fine-tune *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fine-tune .a{animation:pxi-fine-tune-a 1s}@keyframes pxi-fine-tune-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:translateY(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translateY(.6px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fine-tune .b{animation:pxi-fine-tune-b 1s}@keyframes pxi-fine-tune-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateY(9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(-2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateY(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateY(-.6px)}98%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fine-tune .s{animation:pxi-fine-tune-s 1s}@keyframes pxi-fine-tune-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}66%{transform:rotate(-120deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:rotate(8deg) scale(1.2)}100%{transform:scale(1)}}}";
  const shapes = "<path class=\"t\" d=\"M5.5 3V21\"/><path class=\"t\" d=\"M18.5 3V21\"/><path class=\"a\" d=\"M3 14.6A1.6 1.6 0 0 1 4.6 13L6.4 13A1.6 1.6 0 0 1 8 14.6L8 15.65A1.6 1.6 0 0 1 6.4 17.25L4.6 17.25A1.6 1.6 0 0 1 3 15.65Z\"/><path class=\"b\" d=\"M16 8.35A1.6 1.6 0 0 1 17.6 6.75L19.4 6.75A1.6 1.6 0 0 1 21 8.35L21 9.4A1.6 1.6 0 0 1 19.4 11L17.6 11A1.6 1.6 0 0 1 16 9.4Z\"/><path class=\"s\" d=\"M12 8.9Q12.74 11.26 15.1 12Q12.74 12.74 12 15.1Q11.26 12.74 8.9 12Q11.26 11.26 12 8.9Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="fine-tune" {css} {shapes} {...props} />
