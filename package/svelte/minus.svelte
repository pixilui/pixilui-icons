<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-minus{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-minus *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus .l{animation:pxi-minus-l .7s}@keyframes pxi-minus-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.06,1)}36%{transform:scale(.06,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.14,1)}82%{transform:scale(.98,1)}}}";
  const shapes = "<path class=\"l\" d=\"M4.25 12H19.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="minus" {css} {shapes} {...props} />
