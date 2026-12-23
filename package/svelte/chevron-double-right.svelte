<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-chevron-double-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chevron-double-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-right .a{animation:pxi-chevron-double-right-a .75s}@keyframes pxi-chevron-double-right-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1.6px)}64%{transform:translateX(2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateX(-0.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-right .b{animation:pxi-chevron-double-right-b .75s}@keyframes pxi-chevron-double-right-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(3.6px) scale(.94,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(-0.3px)}}}";
  const shapes = "<path class=\"a\" d=\"M12.5 6L17.58 11.08A1.3 1.3 0 0 1 17.58 12.92L12.5 18\"/><path class=\"b\" d=\"M5.5 6L10.58 11.08A1.3 1.3 0 0 1 10.58 12.92L5.5 18\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="chevron-double-right" {css} {shapes} {...props} />
