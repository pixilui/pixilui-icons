<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-square-root{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-square-root *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-square-root .l{animation:pxi-square-root-l 1s}@keyframes pxi-square-root-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}54%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-square-root .x{animation:pxi-square-root-x 1s}@keyframes pxi-square-root-x{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(.2);opacity:0}44%{transform:translateY(-7px) rotate(-90deg) scale(1.2);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{opacity:1}64%{transform:translateY(.8px) rotate(0deg) scale(1.2,.85);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.3px)}92%{transform:none}}}.pxi-square-root [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"l\" pathLength=\"1\" d=\"M2.75 13H5L8.75 20L13 4H21.25\"/><path class=\"x\" d=\"M15.25 10.75L20 16.5M20 10.75L15.25 16.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="square-root" {css} {shapes} {...props} />
