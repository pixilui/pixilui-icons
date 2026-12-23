<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-aperture{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-aperture *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-aperture .b{animation:pxi-aperture-b .95s}@keyframes pxi-aperture-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(-60deg) scale(.42);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(-60deg) scale(.42);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:rotate(10deg) scale(1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-aperture .r{animation:pxi-aperture-r .95s}@keyframes pxi-aperture-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:scale(.94);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:scale(1.04)}88%{transform:none}}}.pxi-aperture .b{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"r\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><g class=\"b\"><path d=\"M8.2 9.8L13.8 2.95\"/><path d=\"M12.01 7.61L20.74 9.03\"/><path d=\"M15.81 9.81L18.94 18.08\"/><path d=\"M15.8 14.2L10.2 21.05\"/><path d=\"M11.99 16.39L3.26 14.97\"/><path d=\"M8.19 14.19L5.06 5.92\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="aperture" {css} {shapes} {...props} />
