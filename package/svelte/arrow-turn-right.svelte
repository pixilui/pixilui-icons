<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-turn-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-turn-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-turn-right .l{animation:pxi-arrow-turn-right-l .85s}@keyframes pxi-arrow-turn-right-l{0%,2%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{stroke-dashoffset:-1;opacity:1}24.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-turn-right .h{animation:pxi-arrow-turn-right-h .85s}@keyframes pxi-arrow-turn-right-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translate(7px,0);opacity:0}19%,46%{transform:translate(-7px,0) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(2px,0) scale(1.08)}88%{transform:none}}}.pxi-arrow-turn-right [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"l\" pathLength=\"1\" d=\"M5.25 20.75V13.5A5 5 0 0 1 10.25 8.5H19.75\"/><path class=\"h\" d=\"M15.25 3.75L19.29 7.79A1 1 0 0 1 19.29 9.21L15.25 13.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-turn-right" {css} {shapes} {...props} />
