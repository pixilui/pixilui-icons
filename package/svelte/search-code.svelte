<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-search-code{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-search-code *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-code .l{animation:pxi-search-code-l 1.05s}@keyframes pxi-search-code-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-1.6px,.8px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translate(1.6px,-1px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-code .a{animation:pxi-search-code-a 1.05s}@keyframes pxi-search-code-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(-.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-code .b{animation:pxi-search-code-b 1.05s}@keyframes pxi-search-code-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-search-code .l{transform-box:view-box;transform-origin:10.75px 10.75px}";
  const shapes = "<g class=\"l\"><path d=\"M2.75 10.75a8 8 0 1 1 16 0a8 8 0 1 1 -16 0Z\"/><path d=\"M16.75 16.75L21.25 21.25\"/><path class=\"a\" d=\"M8.6 8L6.24 10.4A0.5 0.5 0 0 0 6.24 11.1L8.6 13.5\"/><path class=\"b\" d=\"M12.9 8L15.26 10.4A0.5 0.5 0 0 1 15.26 11.1L12.9 13.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="search-code" {css} {shapes} {...props} />
