<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-pill{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pill *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pill .p{animation:pxi-pill-p 1s}@keyframes pxi-pill-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1.4px) rotate(-14deg) scale(1.04,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(-1.8px) rotate(200deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(1px) rotate(374deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-.3px) rotate(357deg)}100%{transform:rotate(360deg)}}}.pxi-pill .p{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"p\"><path d=\"M5.11 18.89A4.75 4.75 0 0 1 5.11 12.18L12.18 5.11A4.75 4.75 0 0 1 18.89 5.11L18.89 5.11A4.75 4.75 0 0 1 18.89 11.82L11.82 18.89A4.75 4.75 0 0 1 5.11 18.89Z\"/><path d=\"M8.65 8.65L15.35 15.35\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="pill" {css} {shapes} {...props} />
