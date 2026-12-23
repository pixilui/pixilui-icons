<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-network{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-network *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-network .n{animation:pxi-network-n 1s}@keyframes pxi-network-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:rotate(-20deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(130deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:rotate(117deg)}92%{transform:rotate(120deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-network .c{animation:pxi-network-c 1s}@keyframes pxi-network-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.8)}76%{transform:scale(1.08)}92%{transform:none}}}.pxi-network .n{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"n\"><path d=\"M12 9.25V6.65M9.62 13.38L7.37 14.68M14.38 13.38L16.63 14.68\"/><path d=\"M9.75 4.4a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z\"/><path d=\"M3.17 15.8a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z\"/><path d=\"M16.33 15.8a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 1 1 -4.5 0Z\"/></g><path class=\"c\" d=\"M9.25 12a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="network" {css} {shapes} {...props} />
