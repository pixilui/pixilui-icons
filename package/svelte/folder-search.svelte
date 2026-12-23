<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-folder-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-folder-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-folder-search .l{animation:pxi-folder-search-l .95s}@keyframes pxi-folder-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-5.6px,1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translate(-7.4px,-3.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(-2px,-4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:translate(.6px,.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}}}";
  const shapes = "<path d=\"M10 20.25L6.75 20.25A4.25 4.25 0 0 1 2.5 16L2.5 7.35A3.35 3.35 0 0 1 5.85 4L8.54 4A1.4 1.4 0 0 1 9.62 4.5L11.34 6.57A1.2 1.2 0 0 0 12.26 7L17.5 7A4 4 0 0 1 21.5 11L21.5 11.5\"/><path class=\"l\" d=\"M12.8 16.2a3.6 3.6 0 1 1 7.2 0a3.6 3.6 0 1 1 -7.2 0ZM18.99 18.79L21.39 21.19\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="folder-search" {css} {shapes} {...props} />
