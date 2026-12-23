<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-back{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-back *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-back .r{animation:pxi-back-fly .5s}@keyframes pxi-back-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(-7px,0px);opacity:0}31%{transform:translate(5.95px,0px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}}";
  const shapes = "<path class=\"r\" d=\"M15 6L9.92 11.08A1.3 1.3 0 0 0 9.92 12.92L15 18\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="back" {css} {shapes} {...props} />
