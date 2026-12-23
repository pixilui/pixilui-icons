<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-earth{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-earth *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-earth .l{animation:pxi-earth-l 1.2s}@keyframes pxi-earth-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(-1.02,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:scale(.1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-earth .e{animation:pxi-earth-e 1.2s}@keyframes pxi-earth-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-earth .l{transform-box:view-box;transform-origin:12px 12px}.pxi-earth .e{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"e\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/></g><g class=\"l\"><path d=\"M3.4 8.75C6 9.75 8.75 8.5 9.5 6.5C9.9 5.4 9 4.5 9.25 3.2\"/><path d=\"M20.9 9.5C18.5 8.5 14.5 8.75 14 11.25C13.5 13.75 16.75 13.5 16.75 16.25C16.75 17.5 16.4 18.75 16.6 19.9\"/><path d=\"M3.2 14.6C5 13.9 8 14 8.5 16.25C8.9 18.2 7.4 18.4 7.75 20.2\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="earth" {css} {shapes} {...props} />
