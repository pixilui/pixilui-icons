<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-tensorflow{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-tensorflow *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-tensorflow .a{animation:pxi-brand-tensorflow-a 1s}@keyframes pxi-brand-tensorflow-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.2px,1.2px)}34%{transform:translate(-1.2px,1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-tensorflow .b{animation:pxi-brand-tensorflow-b 1s}@keyframes pxi-brand-tensorflow-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(1.2px,-1.2px)}34%{transform:translate(1.2px,-1.2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(-.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:none}}}.pxi-brand-tensorflow path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-tensorflow path{fill:#FF6F00}";
  const shapes = "<path class=\"a\" d=\"M3.08 6.88L11.62 2V22L8.2 20.02V8.34L3.06 11.31L3.08 6.88Z\"/><path class=\"b\" d=\"M20.94 11.31L20.92 6.88L12.38 2V22L15.8 20.02V14.39L18.37 15.88L18.36 12.03L15.8 10.57V8.34Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-tensorflow" {css} {shapes} {...props} />
