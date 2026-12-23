<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-scale-weight{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scale-weight *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scale-weight .f{animation:pxi-scale-weight-f 1.05s}@keyframes pxi-scale-weight-f{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.05,.86)}22%{transform:scale(1.05,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:scale(.99,1.03)}58%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scale-weight .n{animation:pxi-scale-weight-n 1.05s}@keyframes pxi-scale-weight-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(-62deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(52deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-scale-weight .n{transform-box:view-box;transform-origin:12px 13.4px}.pxi-scale-weight .f{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<g class=\"f\"><path d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path d=\"M6.4 10.6A7.4 7.4 0 0 1 17.6 10.6L15.1 13.75H8.9Z\"/><path class=\"n\" d=\"M12 13.4L13.4 9.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="scale-weight" {css} {shapes} {...props} />
