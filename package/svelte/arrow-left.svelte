<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-left{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-left *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-left .a{animation:pxi-arrow-left-a .75s}@keyframes pxi-arrow-left-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1.6px,0) scale(0.88,1.06);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(-10.4px,0) scale(1.12,0.9);opacity:0}43%{transform:translate(10.4px,0) scale(1.1,0.9);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(-1.1px,0) scale(1.03,1)}88%{transform:translate(0.15px,0)}}}";
  const shapes = "<path class=\"a\" d=\"M20.25 12L4 12M10.25 18.5L4.46 12.71A1 1 0 0 1 4.46 11.29L10.25 5.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-left" {css} {shapes} {...props} />
