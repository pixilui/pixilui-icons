<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cable-car{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cable-car *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cable-car .t{animation:pxi-cable-car-t 1.25s}@keyframes pxi-cable-car-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(3px,-.45px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-3px,.45px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cable-car .c{animation:pxi-cable-car-c 1.25s}@keyframes pxi-cable-car-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(-2deg)}99%{transform:none}}}.pxi-cable-car .c{transform-box:view-box;transform-origin:12px 4.25px}";
  const shapes = "<path class=\"l\" d=\"M2 5.75L22 2.75\"/><g class=\"t\"><g class=\"c\"><path d=\"M12 4.25V9.25\"/><path d=\"M4 13A3.75 3.75 0 0 1 7.75 9.25L16.25 9.25A3.75 3.75 0 0 1 20 13L20 17A3.75 3.75 0 0 1 16.25 20.75L7.75 20.75A3.75 3.75 0 0 1 4 17Z\"/><path d=\"M4 14.75H20M12 9.25V14.75\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cable-car" {css} {shapes} {...props} />
