<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-shadcn{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-shadcn *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-shadcn .a{animation:pxi-brand-shadcn-a .95s}@keyframes pxi-brand-shadcn-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-1.8px,1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(.9px,-.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-shadcn .b{animation:pxi-brand-shadcn-b .95s}@keyframes pxi-brand-shadcn-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(1.8px,-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(-.9px,.9px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-brand-shadcn path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"b\" d=\"M20.52 11.82L11.82 20.52A.87 .87 0 0 0 13.05 21.75L21.75 13.05A.87 .87 0 0 0 20.52 11.82\"/><path class=\"a\" d=\"M18.78 2.25L2.25 18.78A.87 .87 0 0 0 3.48 20.01L20.01 3.48A.87 .87 0 0 0 18.78 2.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-shadcn" {css} {shapes} {...props} />
