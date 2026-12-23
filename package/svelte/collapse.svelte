<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-collapse{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-collapse *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-collapse .a{animation:pxi-collapse-a .6s}@keyframes pxi-collapse-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translate(calc(var(--s)*2.2px),calc(var(--s)*2.2px))}65%{transform:translate(calc(var(--s)*-.6px),calc(var(--s)*-.6px));animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}}";
  const shapes = "<path class=\"a\" style=\"--s:1\" d=\"M10.25 4L10.25 9.25A1 1 0 0 1 9.25 10.25L4 10.25M10 10L3.25 3.25\"/><path class=\"a\" style=\"--s:-1\" d=\"M13.75 20L13.75 14.75A1 1 0 0 1 14.75 13.75L20 13.75M14 14L20.75 20.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="collapse" {css} {shapes} {...props} />
