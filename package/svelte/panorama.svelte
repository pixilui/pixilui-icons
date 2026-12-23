<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-panorama{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-panorama *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-panorama .h{animation:pxi-panorama-h 1.15s}@keyframes pxi-panorama-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateX(-1.6px) scale(.8,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(1.6px) scale(.8,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-panorama .f{animation:pxi-panorama-f 1.15s}@keyframes pxi-panorama-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1.03,.82);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.03,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-panorama .h{transform-box:view-box;transform-origin:12px 15.6px}";
  const shapes = "<path class=\"f\" d=\"M2.5 5C8.5 7 15.5 7 21.5 5V19C15.5 17 8.5 17 2.5 19Z\"/><path class=\"h\" d=\"M3 15.6L6.86 12.24A1.2 1.2 0 0 1 8.38 12.19L10 13.43A1.2 1.2 0 0 0 11.48 13.4L14.14 11.22A1.2 1.2 0 0 1 15.66 11.22L21 15.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="panorama" {css} {shapes} {...props} />
