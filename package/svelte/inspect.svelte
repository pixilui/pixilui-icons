<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-inspect{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-inspect *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inspect .c{animation:pxi-inspect-c .9s}@keyframes pxi-inspect-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translate(-4.5px,-3.6px)}38%{transform:translate(-4.5px,-3.6px) scale(.82)}46%{transform:translate(-4.5px,-3.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translate(.6px,.5px)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-inspect .f{animation:pxi-inspect-f .9s}@keyframes pxi-inspect-f{0%,34%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.02)}82%{transform:none}}}.pxi-inspect .c{transform-box:view-box;transform-origin:11px 11px}";
  const shapes = "<path class=\"f\" d=\"M10.5 21L8 21A5 5 0 0 1 3 16L3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 10.5\"/><path class=\"c\" d=\"M12.1 14.02A1.5 1.5 0 0 1 14.02 12.1L19.49 14.09A1.05 1.05 0 0 1 19.55 16.05L17.43 16.96A0.9 0.9 0 0 0 16.96 17.43L16.05 19.55A1.05 1.05 0 0 1 14.09 19.49Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="inspect" {css} {shapes} {...props} />
