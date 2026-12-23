<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-rainbow{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rainbow *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rainbow .b{animation:pxi-rainbow-b .76s calc(var(--i)*110ms)}@keyframes pxi-rainbow-b{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}}.pxi-rainbow [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"b\" pathLength=\"1\" style=\"--i:0\" d=\"M2.5 18.5A9.5 9.5 0 0 1 21.5 18.5\"/><path class=\"b\" pathLength=\"1\" style=\"--i:1\" d=\"M6.25 18.5A5.75 5.75 0 0 1 17.75 18.5\"/><path class=\"b\" pathLength=\"1\" style=\"--i:2\" d=\"M10 18.5A2 2 0 0 1 14 18.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="rainbow" {css} {shapes} {...props} />
