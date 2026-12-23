<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-vercel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-vercel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-vercel .w{animation:pxi-brand-vercel-w 1.05s}@keyframes pxi-brand-vercel-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(127deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(118deg)}100%{transform:rotate(120deg)}}}.pxi-brand-vercel .w{transform-box:view-box;transform-origin:12px 14.89px}.pxi-brand-vercel path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"w\" d=\"M12 3.34L22 20.66H2Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-vercel" {css} {shapes} {...props} />
