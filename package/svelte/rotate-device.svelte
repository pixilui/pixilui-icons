<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-rotate-device{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rotate-device *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rotate-device .p{animation:pxi-rotate-device-p 1.2s}@keyframes pxi-rotate-device-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(2px,-1px) rotate(90deg)}56%{transform:translate(2px,-1px) rotate(90deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:rotate(-4deg)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rotate-device .a{animation:pxi-rotate-device-a 1.2s}@keyframes pxi-rotate-device-a{0%,4%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rotate-device .h{animation:pxi-rotate-device-h 1.2s}@keyframes pxi-rotate-device-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:translate(-2px,-3px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-2px,-3px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(1px);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:none}}}.pxi-rotate-device [pathLength]{stroke-dasharray:1}.pxi-rotate-device .p{transform-box:view-box;transform-origin:7.75px 14.4px}";
  const shapes = "<g class=\"p\"><path d=\"M3 10A3 3 0 0 1 6 7L9.5 7A3 3 0 0 1 12.5 10L12.5 18.75A3 3 0 0 1 9.5 21.75L6 21.75A3 3 0 0 1 3 18.75Z\"/><path d=\"M6.75 18.5H8.75\"/></g><path class=\"a\" pathLength=\"1\" d=\"M11.75 3A9.25 9.25 0 0 1 20.75 11.5\"/><path class=\"h\" d=\"M18.5 9.85L20.62 11.97A0.4 0.4 0 0 0 21.18 11.97L23.3 9.85\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="rotate-device" {css} {shapes} {...props} />
