<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-tree{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tree *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tree .c{animation:pxi-tree-c 1.15s}@keyframes pxi-tree-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(1px) skewX(18deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateX(-1px) skewX(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:skewX(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:skewX(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tree .t{animation:pxi-tree-t 1.15s}@keyframes pxi-tree-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:skewX(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:skewX(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:skewX(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-tree .c{transform-box:view-box;transform-origin:12px 17px}.pxi-tree .t{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<path class=\"t\" d=\"M12 21.5V11.5M12 15.75L15 13\"/><path class=\"c\" d=\"M8.5 17A5 5 0 0 1 5.2 8.6A4.6 4.6 0 0 1 8.5 4.8A4.6 4.6 0 0 1 16 5A4.7 4.7 0 0 1 18.8 8.8A5 5 0 0 1 15.5 17Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="tree" {css} {shapes} {...props} />
