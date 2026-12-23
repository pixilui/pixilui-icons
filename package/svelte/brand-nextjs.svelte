<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-nextjs{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-nextjs *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-nextjs .w{animation:pxi-brand-nextjs-w 1.1s}@keyframes pxi-brand-nextjs-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(370deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:rotate(358deg)}100%{transform:rotate(360deg)}}}.pxi-brand-nextjs .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-nextjs path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"w\" d=\"M17.55 20.32A9.95 9.95 0 0 1 12 22C6.48 22 2 17.52 2 12S6.48 2 12 2S22 6.48 22 12C22 14.99 20.69 17.67 18.61 19.5L9.68 8H8V16H9.35V9.71ZM14.78 13.2L16.11 14.92V8H14.78Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-nextjs" {css} {shapes} {...props} />
