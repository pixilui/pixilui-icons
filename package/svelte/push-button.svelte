<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-push-button{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-push-button *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-push-button .b{animation:pxi-push-button-b .85s}@keyframes pxi-push-button-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(3.2px) scale(1.02,.88)}32%{transform:translateY(3.2px) scale(1.02,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1.6px) scale(.99,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(.2px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-push-button .s{animation:pxi-push-button-s .85s}@keyframes pxi-push-button-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.3,1)}32%{transform:scale(1.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.76,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-push-button .b{transform-box:view-box;transform-origin:12px 14.5px}";
  const shapes = "<g class=\"b\"><path d=\"M2.25 9.25A4.75 4.75 0 0 1 7 4.5L17 4.5A4.75 4.75 0 0 1 21.75 9.25L21.75 9.75A4.75 4.75 0 0 1 17 14.5L7 14.5A4.75 4.75 0 0 1 2.25 9.75Z\"/><path class=\"t\" d=\"M8.5 9.5H15.5\"/></g><path class=\"s\" d=\"M6.5 18.75H17.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="push-button" {css} {shapes} {...props} />
