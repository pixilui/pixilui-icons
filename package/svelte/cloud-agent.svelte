<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cloud-agent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud-agent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-agent .c{animation:pxi-cloud-agent-c 1.2s}@keyframes pxi-cloud-agent-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translate(-1.8px,-.6px) rotate(-4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(1.8px,-1px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-agent .e{animation:pxi-cloud-agent-e 1.2s}@keyframes pxi-cloud-agent-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translateX(1.4px)}74%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}}.pxi-cloud-agent .c{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<g class=\"c\"><path d=\"M7 21A4.6 4.6 0 0 1 6.4 11.85A5.9 5.9 0 0 1 17.9 12.6A4.25 4.25 0 0 1 17.25 21Z\"/><path d=\"M12 8.1V5.6\"/><path d=\"M10.65 4.1a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z\"/><path class=\"e\" d=\"M9.6 14.4V16.4M14.4 14.4V16.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cloud-agent" {css} {shapes} {...props} />
