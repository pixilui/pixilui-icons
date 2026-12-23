<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-spline{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-spline *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spline .c{animation:pxi-spline-c 1.05s}@keyframes pxi-spline-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:scale(1,-.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:scale(1,1.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spline .a{animation:pxi-spline-a 1.05s}@keyframes pxi-spline-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(-7.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(1.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(-.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-spline .b{animation:pxi-spline-b 1.05s}@keyframes pxi-spline-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(7.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(-1.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-spline .c{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"c\" d=\"M4.75 17C4.75 9 19.25 15 19.25 7\"/><path class=\"a\" d=\"M2.75 18.2A1.2 1.2 0 0 1 3.95 17L5.55 17A1.2 1.2 0 0 1 6.75 18.2L6.75 19.8A1.2 1.2 0 0 1 5.55 21L3.95 21A1.2 1.2 0 0 1 2.75 19.8Z\"/><path class=\"b\" d=\"M17.25 4.2A1.2 1.2 0 0 1 18.45 3L20.05 3A1.2 1.2 0 0 1 21.25 4.2L21.25 5.8A1.2 1.2 0 0 1 20.05 7L18.45 7A1.2 1.2 0 0 1 17.25 5.8Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="spline" {css} {shapes} {...props} />
