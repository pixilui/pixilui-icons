<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-check{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-check *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-check .k{animation:pxi-ai-check-k .95s}@keyframes pxi-ai-check-k{0%,6%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,44%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}45%{opacity:1}70%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-check .s{animation:pxi-ai-check-s .95s}@keyframes pxi-ai-check-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-18deg) scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(100deg) scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(87deg)}90%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-check [pathLength]{stroke-dasharray:1}.pxi-ai-check .s{transform-box:view-box;transform-origin:10px 10.6px}";
  const shapes = "<path class=\"s\" d=\"M10 2C11.7 7.6 13 8.9 18.5 10.6C13 12.3 11.7 13.6 10 19.2C8.3 13.6 7 12.3 1.5 10.6C7 8.9 8.3 7.6 10 2Z\"/><path class=\"k\" pathLength=\"1\" d=\"M14.68 18.59L16.84 20.67A0.4 0.4 0 0 0 17.42 20.63L21.52 15.64\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-check" {css} {shapes} {...props} />
