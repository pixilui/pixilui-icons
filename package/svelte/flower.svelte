<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-flower{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flower *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flower .p{animation:pxi-flower-p .95s}@keyframes pxi-flower-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(-24deg) scale(.62)}34%{transform:rotate(-24deg) scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(78deg) scale(1.06)}84%{transform:rotate(71deg) scale(.99)}100%{transform:rotate(72deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flower .c{animation:pxi-flower-c .95s}@keyframes pxi-flower-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.8)}40%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1.25)}86%{transform:none}}}.pxi-flower .p{transform-box:view-box;transform-origin:12px 12.35px}";
  const shapes = "<path class=\"p\" d=\"M8.86 8.02A3.75 3.75 0 1 1 15.14 8.02A3.75 3.75 0 1 1 17.09 14.00A3.75 3.75 0 1 1 12.00 17.70A3.75 3.75 0 1 1 6.91 14.00A3.75 3.75 0 1 1 8.86 8.02Z\"/><path class=\"c\" d=\"M9.75 12.35a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="flower" {css} {shapes} {...props} />
