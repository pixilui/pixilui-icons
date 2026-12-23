<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-check-all{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-check-all *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-check-all .a{animation:pxi-check-all-a .85s}@keyframes pxi-check-all-a{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{stroke-dashoffset:-1;opacity:1}16.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}21%{opacity:1}50%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-check-all .b{animation:pxi-check-all-b .85s}@keyframes pxi-check-all-b{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,42%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}43%{opacity:1}74%{stroke-dashoffset:0;opacity:1}}}.pxi-check-all [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"a\" pathLength=\"1\" d=\"M2 13L5.79 16.79A0.6 0.6 0 0 0 6.67 16.76L15.25 6.75\"/><path class=\"b\" pathLength=\"1\" d=\"M11.6 16.4L12.4 17.25L21.75 6.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="check-all" {css} {shapes} {...props} />
