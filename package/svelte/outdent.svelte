<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-outdent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-outdent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-outdent .c{animation:pxi-outdent-c .75s}@keyframes pxi-outdent-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateX(.3px)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-outdent .l{animation:pxi-outdent-l .75s}@keyframes pxi-outdent-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.86,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:scale(1.17,1)}56%{transform:scale(1.17,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(.98,1)}}}.pxi-outdent .l{transform-box:view-box;transform-origin:21px 12px}";
  const shapes = "<path d=\"M3 4.5H21M3 19.5H21\"/><path class=\"l\" d=\"M11.5 9.5H21M11.5 14.5H21\"/><path class=\"c\" d=\"M6.75 9L3.96 11.39A0.8 0.8 0 0 0 3.96 12.61L6.75 15\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="outdent" {css} {shapes} {...props} />
