<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-pine-tree{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pine-tree *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pine-tree .c{animation:pxi-pine-tree-c 1s}@keyframes pxi-pine-tree-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.14,.66)}28%{transform:scale(1.14,.66);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(.9,1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.06,.94)}78%{transform:scale(.99,1.01)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pine-tree .t{animation:pxi-pine-tree-t 1s}@keyframes pxi-pine-tree-t{0%,20%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:scale(1.3,.8)}50%{transform:none}}}.pxi-pine-tree .c{transform-box:view-box;transform-origin:12px 17.5px}.pxi-pine-tree .t{transform-box:view-box;transform-origin:12px 21.75px}";
  const shapes = "<path class=\"t\" d=\"M12 21.75V17.5\"/><path class=\"c\" d=\"M12 2.25L16.5 8H14.75L19 13H16.75L20.25 17.5H3.75L7.25 13H5L9.25 8H7.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="pine-tree" {css} {shapes} {...props} />
