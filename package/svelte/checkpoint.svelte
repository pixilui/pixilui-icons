<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-checkpoint{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-checkpoint *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-checkpoint .r{animation:pxi-checkpoint-back .65s}@keyframes pxi-checkpoint-back{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-50deg)}70%{transform:rotate(6deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-checkpoint .h{animation:pxi-checkpoint-hands .65s cubic-bezier(.23,1,.32,1)}@keyframes pxi-checkpoint-hands{to{transform:rotate(-1turn)}}}.pxi-checkpoint .r,.pxi-checkpoint .h{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"r\"><path d=\"M4.2 8.03A8.75 8.75 0 1 1 3.78 14.99\"/><path d=\"M3.75 3.5L3.75 7A1 1 0 0 0 4.75 8L8.25 8\"/></g><path class=\"h\" d=\"M12 7.25V12L15 13.9\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="checkpoint" {css} {shapes} {...props} />
