<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-timer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-timer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timer .b{animation:pxi-timer-b .95s}@keyframes pxi-timer-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:translateY(1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateY(-.4px)}38%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timer .f{animation:pxi-timer-f .95s}@keyframes pxi-timer-f{0%,6%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.03,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}32%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timer .h{animation:pxi-timer-h .95s}@keyframes pxi-timer-h{0%,10%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(372deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:rotate(357deg)}100%{transform:rotate(360deg)}}}.pxi-timer .f{transform-box:view-box;transform-origin:12px 21.75px}.pxi-timer .h{transform-box:view-box;transform-origin:12px 13.5px}";
  const shapes = "<path class=\"b\" d=\"M9.75 2.25H14.25M12 2.25V5\"/><g class=\"f\"><path d=\"M3.75 13.5a8.25 8.25 0 1 1 16.5 0a8.25 8.25 0 1 1 -16.5 0Z\"/><path class=\"h\" d=\"M12 13.5V9\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="timer" {css} {shapes} {...props} />
