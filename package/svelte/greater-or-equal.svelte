<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-greater-or-equal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-greater-or-equal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-greater-or-equal .a{animation:pxi-greater-or-equal-a .9s}@keyframes pxi-greater-or-equal-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(21deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(-6deg)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-greater-or-equal .b{animation:pxi-greater-or-equal-b .9s}@keyframes pxi-greater-or-equal-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(-21deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(6deg)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-greater-or-equal .c{animation:pxi-greater-or-equal-c .9s}@keyframes pxi-greater-or-equal-c{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-2px) scale(.8,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(.8px) scale(1.06,1)}78%{transform:none}}}.pxi-greater-or-equal .a{transform-box:view-box;transform-origin:18.5px 10px}.pxi-greater-or-equal .b{transform-box:view-box;transform-origin:18.5px 10px}";
  const shapes = "<path class=\"a\" d=\"M5.5 4.5L18.5 10\"/><path class=\"b\" d=\"M18.5 10L5.5 15.5\"/><path class=\"c\" d=\"M5.5 20.5H18.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="greater-or-equal" {css} {shapes} {...props} />
