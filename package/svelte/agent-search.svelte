<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-agent-search{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-search *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-search .l{animation:pxi-agent-search-l 1.1s}@keyframes pxi-agent-search-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-9px,-3.6px)}34%{transform:translate(-9px,-3.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(-3px,-3.6px)}66%{transform:translate(-3px,-3.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:translate(.4px,.3px)}97%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-search .e{animation:pxi-agent-search-e 1.1s}@keyframes pxi-agent-search-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateX(-1.6px) scale(1.2,1.5)}34%{transform:translateX(-1.6px) scale(1.2,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateX(1.6px) scale(1.2,1.5)}66%{transform:translateX(1.6px) scale(1.2,1.5);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-search .h{animation:pxi-agent-search-h 1.1s}@keyframes pxi-agent-search-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-agent-search .h{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<g class=\"h\"><path d=\"M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25\"/><path class=\"a\" d=\"M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z\"/></g><path class=\"e\" d=\"M8.75 12.5V14.25M13.75 12.5V14.25\"/><path class=\"l\" d=\"M14 17.1a3.1 3.1 0 1 1 6.2 0a3.1 3.1 0 1 1 -6.2 0ZM19.33 19.33L21.73 21.73\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="agent-search" {css} {shapes} {...props} />
