<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-elevator{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-elevator *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elevator .m{animation:pxi-elevator-m 1.15s}@keyframes pxi-elevator-m{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(-6.2px)}50%{transform:translateX(-6.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateX(.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elevator .n{animation:pxi-elevator-n 1.15s}@keyframes pxi-elevator-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateX(6.2px)}50%{transform:translateX(6.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateX(-.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elevator .u{animation:pxi-elevator-u 1.15s}@keyframes pxi-elevator-u{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.6);opacity:0}30%,56%{transform:translate(4.5px,6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{opacity:1}84%{transform:translate(0,-1.4px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-elevator .d{animation:pxi-elevator-d 1.15s}@keyframes pxi-elevator-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(.6);opacity:0}30%,56%{transform:translate(-4.5px,-6px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{opacity:1}84%{transform:translate(0,1.4px)}96%{transform:none}}}";
  const shapes = "<path d=\"M3 6.5A4 4 0 0 1 7 2.5L17 2.5A4 4 0 0 1 21 6.5L21 17.5A4 4 0 0 1 17 21.5L7 21.5A4 4 0 0 1 3 17.5Z\"/><path class=\"m\" d=\"M12 2.5V21.5\"/><path class=\"n\" d=\"M12 2.5V21.5\"/><path class=\"u\" d=\"M5.7 13.2L7.12 11.54A0.5 0.5 0 0 1 7.88 11.54L9.3 13.2\"/><path class=\"d\" d=\"M14.7 11L16.12 12.66A0.5 0.5 0 0 0 16.88 12.66L18.3 11\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="elevator" {css} {shapes} {...props} />
