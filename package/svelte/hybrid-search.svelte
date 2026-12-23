<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-hybrid-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-hybrid-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hybrid-search .a{animation:pxi-hybrid-search-a 1.05s}@keyframes pxi-hybrid-search-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(-1px)}34%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translateX(5.7px)}66%{transform:translateX(5.7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hybrid-search .l{animation:pxi-hybrid-search-l 1.05s}@keyframes pxi-hybrid-search-l{0%,50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(3deg) scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-hybrid-search .b{animation:pxi-hybrid-search-b 1.05s}@keyframes pxi-hybrid-search-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateX(.4px)}56%{transform:none}100%{transform:none}}}.pxi-hybrid-search .l{transform-box:view-box;transform-origin:14px 9.4px}";
  const shapes = "<g class=\"l\"><path class=\"a\" d=\"M2.25 9.4a6.15 6.15 0 1 1 12.3 0a6.15 6.15 0 1 1 -12.3 0Z\"/><path class=\"b\" d=\"M7.95 9.4a6.15 6.15 0 1 1 12.3 0a6.15 6.15 0 1 1 -12.3 0Z\"/><path class=\"h\" d=\"M18.45 13.75L21.75 20\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="hybrid-search" {css} {shapes} {...props} />
