<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-window-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-window-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-window-add .w{animation:pxi-window-add-w .9s}@keyframes pxi-window-add-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1,.36)}30%{transform:scale(1,.36);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1.01,1.06)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-window-add .s{animation:pxi-window-add-s .9s}@keyframes pxi-window-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:scale(0)}46%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(8deg) scale(1.3)}90%{transform:scale(.98)}}}.pxi-window-add .w{transform-box:view-box;transform-origin:12px 3.5px}";
  const shapes = "<g class=\"w\"><path d=\"M11.5 20.5L7 20.5A4.5 4.5 0 0 1 2.5 16L2.5 8A4.5 4.5 0 0 1 7 3.5L17 3.5A4.5 4.5 0 0 1 21.5 8L21.5 11.5\"/><path d=\"M2.5 9H21.5\"/><path d=\"M5.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6 6.25L6.01 6.25M8.7 6.25a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 6.25L9.01 6.25\"/></g><path class=\"s\" d=\"M18.25 14.75L18.25 21.25M15 18L21.5 18\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="window-add" {css} {shapes} {...props} />
