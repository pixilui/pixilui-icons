<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-divide{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-divide *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-divide .a{animation:pxi-divide-a .9s}@keyframes pxi-divide-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(12px) scale(1.3)}44%{transform:translateY(12px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(-1.4px) scale(1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-divide .b{animation:pxi-divide-b .9s}@keyframes pxi-divide-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translateY(-12px) scale(1.3)}44%{transform:translateY(-12px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translateY(1.4px) scale(1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-divide .l{animation:pxi-divide-l .9s}@keyframes pxi-divide-l{0%,18%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(.55,1)}36%{transform:scale(1.08,1)}48%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(.55,1)}72%{transform:scale(1.06,1)}88%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M4 12H20\"/><path class=\"a\" d=\"M11.7 6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 6L12.01 6\"/><path class=\"b\" d=\"M11.7 18a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 18L12.01 18\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="divide" {css} {shapes} {...props} />
