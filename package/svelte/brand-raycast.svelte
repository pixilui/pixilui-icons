<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-raycast{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-raycast *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-raycast .a{animation:pxi-brand-raycast-a .95s}@keyframes pxi-brand-raycast-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1px,-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(-1.8px,1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(.3px,-.3px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-raycast .b{animation:pxi-brand-raycast-b .95s}@keyframes pxi-brand-raycast-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-.6px,.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(1px,-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:none}}}.pxi-brand-raycast path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-raycast path{fill:#FF6363}";
  const shapes = "<path class=\"a\" d=\"M7 14.91V17L2 11.99L3.05 10.95ZM9.09 17H7L12.01 22L13.05 20.96ZM7.53 6.48L6.48 7.52L7.6 8.64L8.64 7.6ZM16.4 15.36L15.37 16.4L16.48 17.52L17.53 16.48ZM5.29 8.72L4.24 9.76L7 12.52V10.43ZM13.57 17H11.48L14.24 19.76L15.28 18.71Z\"/><path class=\"b\" d=\"M20.96 13.04L22 12L12 2L10.96 3.04L14.91 7H12.52L9.76 4.24L8.72 5.29L10.44 7H9.24V14.76H17V13.57L18.72 15.29L19.76 14.24L17 11.47V9.09Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-raycast" {css} {shapes} {...props} />
