<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-skew{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-skew *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skew .b{animation:pxi-skew-b .95s}@keyframes pxi-skew-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translateX(-.8px) skewX(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(.8px) skewX(26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:skewX(-5deg)}94%{transform:none}}}.pxi-skew .b{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<path class=\"b\" d=\"M6.53 5.57A2.2 2.2 0 0 1 8.64 4L18.8 4A2.2 2.2 0 0 1 20.91 6.83L17.47 18.43A2.2 2.2 0 0 1 15.36 20L5.2 20A2.2 2.2 0 0 1 3.09 17.17Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="skew" {css} {shapes} {...props} />
