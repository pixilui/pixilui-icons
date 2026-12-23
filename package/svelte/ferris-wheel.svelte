<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ferris-wheel{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ferris-wheel *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ferris-wheel .w{animation:pxi-ferris-wheel-w 1.4s}@keyframes pxi-ferris-wheel-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(130deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:rotate(117deg)}98%{transform:rotate(120deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ferris-wheel .l{animation:pxi-ferris-wheel-l 1.4s}@keyframes pxi-ferris-wheel-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:scale(1.03,.96);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:scale(.98,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}}.pxi-ferris-wheel .w{transform-box:view-box;transform-origin:12px 10.2px}.pxi-ferris-wheel .l{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"w\"><path d=\"M10.5 3.9a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM15.96 7.05a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM15.96 13.35a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM10.5 16.5a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM5.04 13.35a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0ZM5.04 7.05a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z\"/><path d=\"M13.84 4.18A6.3 6.3 0 0 1 16.3 5.59M18.14 8.78A6.3 6.3 0 0 1 18.14 11.62M16.3 14.81A6.3 6.3 0 0 1 13.84 16.22M10.16 16.22A6.3 6.3 0 0 1 7.7 14.81M5.86 11.62A6.3 6.3 0 0 1 5.86 8.78M7.7 5.59A6.3 6.3 0 0 1 10.16 4.18\"/></g><path class=\"l\" d=\"M10.9 10.2a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0ZM11.4 11.2L7.5 21.5M12.6 11.2L16.5 21.5M5.5 21.5H18.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ferris-wheel" {css} {shapes} {...props} />
