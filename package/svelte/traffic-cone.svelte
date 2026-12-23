<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-traffic-cone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-traffic-cone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-traffic-cone .c{animation:pxi-traffic-cone-c 1.1s}@keyframes pxi-traffic-cone-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(1px,-.6px) rotate(15deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-1px,-.6px) rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:rotate(8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(2deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-traffic-cone .c{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<g class=\"c\"><path d=\"M6 19.75L10.2 4.2A1.75 1.75 0 0 1 11.9 2.9H12.1A1.75 1.75 0 0 1 13.8 4.2L18 19.75\"/><path d=\"M8.9 9.25H15.1M7.5 14.5H16.5\"/><path d=\"M2.75 19.75H21.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="traffic-cone" {css} {shapes} {...props} />
