<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cursor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cursor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cursor .c{animation:pxi-cursor-c .85s}@keyframes pxi-cursor-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(4px,3px) rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translate(-.8px,-.6px) rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(-.8px,-.6px) scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.05)}90%{transform:scale(.99)}}}.pxi-cursor .c{transform-box:view-box;transform-origin:2.5px 2.5px}";
  const shapes = "<path class=\"c\" d=\"M4.06 6.88A2.2 2.2 0 0 1 6.88 4.06L18.74 8.3A1.9 1.9 0 0 1 18.87 11.83L14.46 13.8A1.3 1.3 0 0 0 13.8 14.46L11.83 18.87A1.9 1.9 0 0 1 8.3 18.74Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cursor" {css} {shapes} {...props} />
