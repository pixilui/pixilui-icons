<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cloud{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud .c{animation:pxi-cloud-c .9s}@keyframes pxi-cloud-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translate(1px,-2px) scale(.96,1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:translate(-.6px,-.4px) scale(1.02,.97);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translateY(.2px)}}}.pxi-cloud .c{transform-box:view-box;transform-origin:12px 18.75px}";
  const shapes = "<path class=\"c\" d=\"M7 18.75A4.75 4.75 0 0 1 6.4 9.3A5.9 5.9 0 0 1 17.9 10.1A4.35 4.35 0 0 1 17.25 18.75Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cloud" {css} {shapes} {...props} />
