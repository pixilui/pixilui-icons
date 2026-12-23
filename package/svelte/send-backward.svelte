<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-send-backward{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-send-backward *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-send-backward .b{animation:pxi-send-backward-b .95s}@keyframes pxi-send-backward-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(4px,4px) scale(1.08);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(-3px,-3px) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translate(.6px,.6px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-send-backward .a{animation:pxi-send-backward-a .95s}@keyframes pxi-send-backward-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-1.4px,-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(.6px,.6px) scale(1.07)}78%{transform:none}}}.pxi-send-backward .b{transform-box:view-box;transform-origin:15.4px 15.4px}";
  const shapes = "<path class=\"a\" d=\"M3 6.5A3.5 3.5 0 0 1 6.5 3L11.75 3A3.5 3.5 0 0 1 15.25 6.5L15.25 11.75A3.5 3.5 0 0 1 11.75 15.25L6.5 15.25A3.5 3.5 0 0 1 3 11.75Z\"/><path class=\"b\" d=\"M18.5 9.25H18.75A2.75 2.75 0 0 1 21.5 12V18.75A2.75 2.75 0 0 1 18.75 21.5H12A2.75 2.75 0 0 1 9.25 18.75V18.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="send-backward" {css} {shapes} {...props} />
