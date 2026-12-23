<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-tablet{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-tablet *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-tablet .t{animation:pxi-tablet-t .95s}@keyframes pxi-tablet-t{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(-95deg) scale(.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:rotate(-90deg) scale(1)}52%{transform:rotate(-90deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}95%{transform:none}}}.pxi-tablet .t{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"t\"><path d=\"M3.75 6.25A4 4 0 0 1 7.75 2.25L16.25 2.25A4 4 0 0 1 20.25 6.25L20.25 17.75A4 4 0 0 1 16.25 21.75L7.75 21.75A4 4 0 0 1 3.75 17.75Z\"/><path d=\"M10.75 18.5H13.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="tablet" {css} {shapes} {...props} />
