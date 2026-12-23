<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-eraser{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-eraser *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-eraser .e{animation:pxi-ai-eraser-e .9s}@keyframes pxi-ai-eraser-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}12%{transform:translate(-1.4px,.5px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(3px,.5px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translate(-1px,.5px) rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(3px,.5px) rotate(5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-.6px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-eraser .l{animation:pxi-ai-eraser-l .9s}@keyframes pxi-ai-eraser-l{0%,10%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{stroke-dashoffset:-1;opacity:1}55%,64%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}65%{opacity:1}92%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-eraser .s{animation:pxi-ai-eraser-s .9s}@keyframes pxi-ai-eraser-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-90deg) scale(0)}50%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(10deg) scale(1.25)}90%{transform:rotate(-2deg) scale(.96)}}}.pxi-ai-eraser [pathLength]{stroke-dasharray:1}.pxi-ai-eraser .e{transform-box:view-box;transform-origin:11px 19px}";
  const shapes = "<g class=\"e\"><path d=\"M4.89 17.6A2.4 2.4 0 0 1 4.89 14.2L12.45 6.64A2.4 2.4 0 0 1 15.85 6.64L18.11 8.9A2.4 2.4 0 0 1 18.11 12.3L10.55 19.86A2.4 2.4 0 0 1 7.15 19.86Z\"/><path d=\"M7.43 11.66L13.09 17.32\"/></g><path class=\"l\" pathLength=\"1\" d=\"M11.5 21.25H20.75\"/><path class=\"s\" d=\"M5.75 2.25Q6.53 4.72 9 5.5Q6.53 6.28 5.75 8.75Q4.97 6.28 2.5 5.5Q4.97 4.72 5.75 2.25Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-eraser" {css} {shapes} {...props} />
