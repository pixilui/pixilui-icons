<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-leaf{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-leaf *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-leaf .l{animation:pxi-leaf-l 1.15s}@keyframes pxi-leaf-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-26deg) skewX(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:rotate(20deg) skewX(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(-13deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-leaf .l{transform-box:view-box;transform-origin:3.25px 20.75px}";
  const shapes = "<g class=\"l\"><path d=\"M20.25 3.75C20.9 11.5 18.5 18.25 11.5 18.25A6.75 6.75 0 0 1 4.75 11.5C4.75 5.5 12 5.5 20.25 3.75Z\"/><path d=\"M3.25 20.75C5.5 15.5 9 12.5 14 10.75\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="leaf" {css} {shapes} {...props} />
