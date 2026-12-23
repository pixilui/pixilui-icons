<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-italic{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-italic *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-italic .i{animation:pxi-italic-i .8s}@keyframes pxi-italic-i{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:skewX(13deg)}38%{transform:skewX(13deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:skewX(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:skewX(2.5deg)}88%{transform:skewX(-.6deg)}}}.pxi-italic .i{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<g class=\"i\"><path d=\"M10 4H17.5M6.5 20H14M13.75 4L10.25 20\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="italic" {css} {shapes} {...props} />
