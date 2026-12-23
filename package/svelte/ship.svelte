<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ship{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ship *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ship .s{animation:pxi-ship-s 1s}@keyframes pxi-ship-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-.7px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(.4px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateY(-.3px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:rotate(.8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ship .w{animation:pxi-ship-w 1s}@keyframes pxi-ship-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(-1.4px) scale(1,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(1.4px) scale(1,.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateX(-.6px) scale(1,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-ship .s{transform-box:view-box;transform-origin:12px 17px}";
  const shapes = "<path class=\"s\" d=\"M4.6 16.5L2.75 12.2L12 9.25L21.25 12.2L19.4 16.5M5.75 11.2V8.25A2 2 0 0 1 7.75 6.25H16.25A2 2 0 0 1 18.25 8.25V11.2M12 9.25V13.5M10 6.25V3H14V6.25\"/><path class=\"w\" d=\"M2.5 20.5C4.1 20.5 4.9 19.5 6.5 19.5C8.9 19.5 9.6 20.75 12 20.75C14.4 20.75 15.1 19.5 17.5 19.5C19.1 19.5 19.9 20.5 21.5 20.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ship" {css} {shapes} {...props} />
