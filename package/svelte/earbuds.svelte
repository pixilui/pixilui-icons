<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-earbuds{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-earbuds *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-earbuds .a{animation:pxi-earbuds-a 1s}@keyframes pxi-earbuds-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-2.4px) rotate(-14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(.6px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(1px) rotate(5deg)}50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(-1.4px) rotate(-8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}78%{transform:translateY(.3px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-earbuds .b{animation:pxi-earbuds-b 1s}@keyframes pxi-earbuds-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) rotate(-5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateY(.6px) rotate(-2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:translateY(-2.4px) rotate(14deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}58%{transform:translateY(.6px) rotate(-2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.6px) rotate(3deg)}90%{transform:none}}}";
  const shapes = "<path class=\"a\" d=\"M9.75 13V18.75A1.75 1.75 0 0 1 6.25 18.75V12.4A3.9 3.9 0 1 1 9.75 7.6V13\"/><path class=\"b\" d=\"M14.25 13V18.75A1.75 1.75 0 0 0 17.75 18.75V12.4A3.9 3.9 0 1 0 14.25 7.6V13\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="earbuds" {css} {shapes} {...props} />
