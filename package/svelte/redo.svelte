<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-redo{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-redo *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-redo .g{animation:pxi-redo-g .7s}@keyframes pxi-redo-g{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(70deg) scale(.9)}65%{transform:rotate(-10deg)}}}.pxi-redo .g{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"g\"><path d=\"M16.25 4L20.04 7.79A1 1 0 0 1 20.04 9.21L16.25 13M20.5 8.5H9.25A5.75 5.75 0 0 0 9.25 20H14.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="redo" {css} {shapes} {...props} />
