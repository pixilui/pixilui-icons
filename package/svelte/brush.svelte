<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-brush{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brush *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brush .b{animation:pxi-brush-b 1s}@keyframes pxi-brush-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-1px) rotate(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(2.4px,.6px) rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translate(-.8px,-1.4px) rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brush .t{animation:pxi-brush-t 1s}@keyframes pxi-brush-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:skewX(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:skewX(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:skewX(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-brush .b{transform-box:view-box;transform-origin:8px 20px}.pxi-brush .t{transform-box:view-box;transform-origin:10.4px 14px}";
  const shapes = "<g class=\"b\"><path d=\"M20.6 3.4C19.8 2.6 18.7 2.7 17.9 3.4L10.4 10.3C9.3 11.3 9.3 12.7 10.3 13.7C11.3 14.7 12.7 14.7 13.7 13.6L20.6 6.1C21.3 5.3 21.4 4.2 20.6 3.4Z\"/><path class=\"t\" d=\"M9.4 13.2A3.9 3.9 0 0 0 4.5 16.9C4.5 18.7 3.6 19.8 2.6 20.4C5.8 22 11.2 21.2 11.2 16.6C11.2 16 11.1 15.4 10.9 14.8\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brush" {css} {shapes} {...props} />
