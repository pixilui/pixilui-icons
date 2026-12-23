<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-angle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-angle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-angle .a{animation:pxi-angle-a 1s}@keyframes pxi-angle-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(48deg)}32%{transform:rotate(48deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}64%{transform:rotate(-5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(1.5deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-angle .c{animation:pxi-angle-c 1s}@keyframes pxi-angle-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:1;opacity:1}20.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}64%{stroke-dashoffset:0;opacity:1}}}.pxi-angle [pathLength]{stroke-dasharray:1}.pxi-angle .a{transform-box:view-box;transform-origin:3px 20px}";
  const shapes = "<path class=\"b\" d=\"M3 20H21.5\"/><path class=\"a\" d=\"M3 20L15 4.5\"/><path class=\"c\" pathLength=\"1\" d=\"M13.5 20A10.5 10.5 0 0 0 9.4 11.7\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="angle" {css} {shapes} {...props} />
