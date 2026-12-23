<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-user-heart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-user-heart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-heart .k{animation:pxi-user-heart-k .95s}@keyframes pxi-user-heart-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.4)}38%{transform:scale(.75);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.28)}72%{transform:scale(.96)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-user-heart .h{animation:pxi-user-heart-h .95s}@keyframes pxi-user-heart-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-1.8px)}38%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-1.4px)}74%{transform:none}}}";
  const shapes = "<path class=\"b\" d=\"M2.75 20.75C2.75 16.8 6.1 14.2 10.75 14.2C11.4 14.2 12 14.25 12.6 14.35\"/><path class=\"h\" d=\"M6.35 6.9a4.4 4.4 0 1 1 8.8 0a4.4 4.4 0 1 1 -8.8 0Z\"/><path class=\"k\" d=\"M17.6 21.25C16.98 21.25 13.7 19.07 13.7 16.89C13.7 15.56 14.64 14.7 15.65 14.7C16.51 14.7 17.21 15.17 17.6 15.95C17.99 15.17 18.69 14.7 19.55 14.7C20.56 14.7 21.5 15.56 21.5 16.89C21.5 19.07 18.22 21.25 17.6 21.25Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="user-heart" {css} {shapes} {...props} />
