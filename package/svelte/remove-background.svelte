<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-remove-background{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-remove-background *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-remove-background .f{animation:pxi-remove-background-f .95s}@keyframes pxi-remove-background-f{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:rotate(12deg) scale(1.5);opacity:0}23%,44%{transform:rotate(-12deg) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}72%{transform:rotate(2deg) scale(1.08)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-remove-background .h{animation:pxi-remove-background-h .95s}@keyframes pxi-remove-background-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateY(-1px) scale(1.2)}44%{transform:translateY(-1px) scale(1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-remove-background .b{animation:pxi-remove-background-b .95s}@keyframes pxi-remove-background-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.16)}44%{transform:scale(1.16);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:none}}}.pxi-remove-background .f{transform-box:view-box;transform-origin:12px 12px}.pxi-remove-background .b{transform-box:view-box;transform-origin:12px 18.25px}";
  const shapes = "<path class=\"f\" d=\"M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16\"/><path class=\"h\" d=\"M9.1 9.5a2.9 2.9 0 1 1 5.8 0a2.9 2.9 0 1 1 -5.8 0Z\"/><path class=\"b\" d=\"M6.75 18.25C7 15.8 9 14.4 12 14.4C15 14.4 17 15.8 17.25 18.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="remove-background" {css} {shapes} {...props} />
