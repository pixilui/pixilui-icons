<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-planet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-planet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-planet .r{animation:pxi-planet-r 1s}@keyframes pxi-planet-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:rotate(26deg) scale(1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(-15deg) scale(.99);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:rotate(-1deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-planet .p{animation:pxi-planet-p 1s}@keyframes pxi-planet-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}}.pxi-planet .r{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"p\" d=\"M6 12a6 6 0 1 1 12 0a6 6 0 1 1 -12 0Z\"/><path class=\"r\" d=\"M6.6 9.3C3.7 11.7 1.9 14.4 2.6 15.8C3.6 17.7 8.7 16.7 13.9 13.6C19.1 10.5 22.4 6.6 21.4 4.7C20.7 3.5 18 3.6 14.9 4.9\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="planet" {css} {shapes} {...props} />
