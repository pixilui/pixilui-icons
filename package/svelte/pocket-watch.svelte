<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-pocket-watch{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pocket-watch *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pocket-watch .w{animation:pxi-pocket-watch-w 1.25s}@keyframes pxi-pocket-watch-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(-19deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}95%{transform:none}}}.pxi-pocket-watch .w{transform-box:view-box;transform-origin:12px 2px}";
  const shapes = "<g class=\"w\"><path d=\"M4.5 14.25a7.5 7.5 0 1 1 15 0a7.5 7.5 0 1 1 -15 0Z\"/><path class=\"h\" d=\"M12 6.75V5M12 10.25V14.25L14.5 15.75\"/><path d=\"M10.4 3.4a1.6 1.6 0 1 1 3.2 0a1.6 1.6 0 1 1 -3.2 0Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="pocket-watch" {css} {shapes} {...props} />
