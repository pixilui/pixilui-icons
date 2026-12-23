<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-windsock{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-windsock *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-windsock .w{animation:pxi-windsock-w 1.1s}@keyframes pxi-windsock-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(34deg) scale(.92,.8)}28%{transform:rotate(34deg) scale(.92,.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(-7deg) skewY(-3deg) scale(1.03,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(4deg) skewY(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:rotate(-2deg) skewY(-1deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-windsock .p{animation:pxi-windsock-p 1.1s}@keyframes pxi-windsock-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-1.5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-windsock .w{transform-box:view-box;transform-origin:4px 8.6px}.pxi-windsock .p{transform-box:view-box;transform-origin:4px 21.75px}";
  const shapes = "<path class=\"p\" d=\"M4 2.25V21.75\"/><g class=\"w\"><path d=\"M4 4.68A0.6 0.6 0 0 1 4.68 4.09L19.78 6.09A1.4 1.4 0 0 1 21 7.48L21 9.77A1.4 1.4 0 0 1 19.78 11.16L4.68 13.16A0.6 0.6 0 0 1 4 12.57Z\"/><path d=\"M9.75 4.75V12.5M15.4 5.5V11.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="windsock" {css} {shapes} {...props} />
