<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-browser-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-browser-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-search .l{animation:pxi-browser-search-l 1.05s}@keyframes pxi-browser-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-9.4px,-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(-1px,-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-8.6px,1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translate(.6px,.5px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-browser-search .w{animation:pxi-browser-search-w 1.05s}@keyframes pxi-browser-search-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}";
  const shapes = "<g class=\"w\"><path d=\"M10.5 20.5L7 20.5A4.5 4.5 0 0 1 2.5 16L2.5 8A4.5 4.5 0 0 1 7 3.5L17 3.5A4.5 4.5 0 0 1 21.5 8L21.5 10.5M2.5 9H21.5\"/><path d=\"M5.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6 6.25L6.01 6.25M8.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 6.25L9.01 6.25\"/></g><path class=\"l\" d=\"M13.1 16.4a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0ZM19.12 18.92L21.52 21.32\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="browser-search" {css} {shapes} {...props} />
