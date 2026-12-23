<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-canvas{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-canvas *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-canvas .e{animation:pxi-ai-canvas-e 1.15s}@keyframes pxi-ai-canvas-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}38%{transform:rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-canvas .s{animation:pxi-ai-canvas-s 1.15s}@keyframes pxi-ai-canvas-s{0%,3%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{stroke-dashoffset:-1;opacity:1}18.1%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}74%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}86%{transform:scale(1.12)}100%{transform:scale(1);stroke-dashoffset:0}}}.pxi-ai-canvas [pathLength]{stroke-dasharray:1}.pxi-ai-canvas .e{transform-box:view-box;transform-origin:12px 21.75px}.pxi-ai-canvas .s{transform-box:view-box;transform-origin:12px 10.5px}";
  const shapes = "<g class=\"e\"><path d=\"M3.25 7A2.5 2.5 0 0 1 5.75 4.5L18.25 4.5A2.5 2.5 0 0 1 20.75 7L20.75 14A2.5 2.5 0 0 1 18.25 16.5L5.75 16.5A2.5 2.5 0 0 1 3.25 14Z\"/><path d=\"M12 4.5V2.25M7.75 16.5L5.75 21.75M16.25 16.5L18.25 21.75M12 16.5V19.5\"/></g><path class=\"s\" pathLength=\"1\" d=\"M12 7Q12.7 9.8 15.5 10.5Q12.7 11.2 12 14Q11.3 11.2 8.5 10.5Q11.3 9.8 12 7Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-canvas" {css} {shapes} {...props} />
