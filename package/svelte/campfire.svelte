<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-campfire{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-campfire *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-campfire .f{animation:pxi-campfire-f 1.1s}@keyframes pxi-campfire-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:scale(.8,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:skewX(13deg) scale(1.02,1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:skewX(-10deg) scale(.96,.82);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:skewX(10deg) scale(.98,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:skewX(-5deg) scale(1.03,.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-campfire .w{animation:pxi-campfire-w 1.1s}@keyframes pxi-campfire-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:none}}}.pxi-campfire .f{transform-box:view-box;transform-origin:12px 15.5px}";
  const shapes = "<path class=\"w\" d=\"M4 21.25L20 16.75M20 21.25L4 16.75\"/><path class=\"f\" d=\"M12 2.5C12.6 5.75 16.5 7 16.5 11A4.5 4.5 0 0 1 7.5 11C7.5 9.2 8.4 8 9.4 7.1C9.7 8 10.2 8.6 11 8.9C10.6 6.5 11 4.2 12 2.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="campfire" {css} {shapes} {...props} />
