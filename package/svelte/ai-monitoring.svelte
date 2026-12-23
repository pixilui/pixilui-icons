<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-monitoring{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-monitoring *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-monitoring .w{animation:pxi-ai-monitoring-w 1.15s}@keyframes pxi-ai-monitoring-w{0%,8%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-monitoring .p{animation:pxi-ai-monitoring-p 1.15s}@keyframes pxi-ai-monitoring-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-monitoring .o{animation:pxi-ai-monitoring-o 1.15s}@keyframes pxi-ai-monitoring-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1,1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:scale(1.02,1.05);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}}.pxi-ai-monitoring [pathLength]{stroke-dasharray:1}.pxi-ai-monitoring .o{transform-box:view-box;transform-origin:12px 8px}";
  const shapes = "<g class=\"e\"><path class=\"o\" d=\"M4 8C5.9 5 8.7 3 12 3C15.3 3 18.1 5 20 8C18.1 11 15.3 13 12 13C8.7 13 5.9 11 4 8Z\"/><path class=\"p\" d=\"M10.25 8a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z\"/></g><path class=\"w\" pathLength=\"1\" d=\"M2.25 18.75H7L9 16L12 21.5L14.4 18.75H21.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-monitoring" {css} {shapes} {...props} />
