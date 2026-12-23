<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-infinity{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-infinity *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-infinity .l{animation:pxi-infinity-l .95s}@keyframes pxi-infinity-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{stroke-dashoffset:-1;opacity:1}34.1%,35%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{opacity:1}80%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-infinity .g{animation:pxi-infinity-g .95s}@keyframes pxi-infinity-g{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-infinity [pathLength]{stroke-dasharray:1}.pxi-infinity .g{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"g\"><path class=\"l\" pathLength=\"1\" d=\"M12 12C10 9 8.6 7 6.5 7A5 5 0 0 0 6.5 17C8.6 17 10 15 12 12C14 9 15.4 7 17.5 7A5 5 0 0 1 17.5 17C15.4 17 14 15 12 12\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="infinity" {css} {shapes} {...props} />
