<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-kotlin{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-kotlin *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-kotlin .w{animation:pxi-brand-kotlin-w 1s}@keyframes pxi-brand-kotlin-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:skewY(0deg) scale(.72,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:skewY(-9deg) scale(1.05,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:skewY(7deg) scale(.94,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:skewY(-2deg)}94%{transform:none}}}.pxi-brand-kotlin .w{transform-box:view-box;transform-origin:2px 12px}.pxi-brand-kotlin path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-kotlin path{fill:#7F52FF}";
  const shapes = "<path class=\"w\" d=\"M22 22H2V2H22L12 12Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-kotlin" {css} {shapes} {...props} />
