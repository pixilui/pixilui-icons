<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-search-tool{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-search-tool *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-tool .l{animation:pxi-search-tool-zoom .8s}@keyframes pxi-search-tool-zoom{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{transform:scale(1.28)}50%{transform:translateX(-2.2px) scale(1.08);animation-timing-function:ease-in-out}75%{transform:translateX(1.8px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-search-tool .c{animation:pxi-search-tool-open .8s}@keyframes pxi-search-tool-open{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{transform:translate(calc(var(--x)*1.5px),calc(var(--y)*1.5px))}60%{transform:translate(calc(var(--x)*-.7px),calc(var(--y)*-.7px));animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}:is([data-working],[aria-busy=true]) .pxi-search-tool .l{animation:pxi-search-tool-sweep 1.2s ease-in-out infinite}@keyframes pxi-search-tool-sweep{25%{transform:translateX(-2px)}75%{transform:translateX(2px)}}}[data-pxi-paused] .pxi-search-tool *{animation-play-state:paused!important}";
  const shapes = "<g class=\"l\"><path d=\"M7.25 11.25a4 4 0 1 1 8 0a4 4 0 1 1 -8 0ZM14.2 14.2L17 17\"/></g><path class=\"c\" style=\"--x:1;--y:1\" d=\"M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16\"/><path class=\"c\" style=\"--x:-1;--y:1\" d=\"M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16\"/><path class=\"c\" style=\"--x:-1;--y:-1\" d=\"M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8\"/><path class=\"c\" style=\"--x:1;--y:-1\" d=\"M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="search-tool" {css} {shapes} {...props} />
