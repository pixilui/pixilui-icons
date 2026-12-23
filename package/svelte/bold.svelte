<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bold{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bold *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bold .a{animation:pxi-bold-a .8s}@keyframes pxi-bold-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.78,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1.16,1)}66%{transform:scale(.98,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bold .b{animation:pxi-bold-b .8s}@keyframes pxi-bold-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(.78,1)}34%{transform:scale(.78,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.16,1)}80%{transform:scale(.98,1)}}}.pxi-bold .a{transform-box:view-box;transform-origin:7px 12px}.pxi-bold .b{transform-box:view-box;transform-origin:7px 12px}";
  const shapes = "<path class=\"a\" d=\"M7 12V4.75A1 1 0 0 1 8 3.75H12.75A4.13 4.13 0 0 1 12.75 12H7\"/><path class=\"b\" d=\"M7 12V19.25A1 1 0 0 0 8 20.25H13.75A4.13 4.13 0 0 0 13.75 12H7\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bold" {css} {shapes} {...props} />
