<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-route{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-route *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-route .r{animation:pxi-route-r 1.05s}@keyframes pxi-route-r{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{stroke-dashoffset:-1;opacity:1}12.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}23%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-route .a{animation:pxi-route-a 1.05s}@keyframes pxi-route-a{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(.3)}16%{transform:scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1.35)}54%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-route .b{animation:pxi-route-b 1.05s}@keyframes pxi-route-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}52%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:scale(1.3)}88%{transform:scale(.96)}96%{transform:none}}}.pxi-route [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"a\" d=\"M3 18.25a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z\"/><path class=\"r\" pathLength=\"1\" d=\"M8 18.25H15.4A3.1 3.1 0 0 0 15.4 12H8.6A3.1 3.1 0 0 1 8.6 5.75H16\"/><path class=\"b\" d=\"M16 5.75a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="route" {css} {shapes} {...props} />
