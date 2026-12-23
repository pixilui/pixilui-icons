<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-autopilot{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-autopilot *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-autopilot .w{animation:pxi-autopilot-w 1.2s}@keyframes pxi-autopilot-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-100deg) scale(.94)}32%{transform:rotate(-100deg) scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(84deg) scale(1.04)}68%{transform:rotate(84deg) scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}98%{transform:none}}}.pxi-autopilot .w{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"w\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path d=\"M9.4 12a2.6 2.6 0 1 1 5.2 0a2.6 2.6 0 1 1 -5.2 0Z\"/><path d=\"M3 10.9L9.45 11.5M21 10.9L14.55 11.5M12 14.6V21.2\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="autopilot" {css} {shapes} {...props} />
