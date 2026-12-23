<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-chevron-double-left{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chevron-double-left *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-left .a{animation:pxi-chevron-double-left-a .75s}@keyframes pxi-chevron-double-left-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-1.6px)}64%{transform:translateX(-2.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:translateX(0.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chevron-double-left .b{animation:pxi-chevron-double-left-b .75s}@keyframes pxi-chevron-double-left-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translateX(-3.6px) scale(.94,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateX(0.3px)}}}";
  const shapes = "<path class=\"a\" d=\"M11.5 6L6.42 11.08A1.3 1.3 0 0 0 6.42 12.92L11.5 18\"/><path class=\"b\" d=\"M18.5 6L13.42 11.08A1.3 1.3 0 0 0 13.42 12.92L18.5 18\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="chevron-double-left" {css} {shapes} {...props} />
