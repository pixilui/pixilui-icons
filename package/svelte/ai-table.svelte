<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-table{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-table *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-table .t{animation:pxi-ai-table-t .85s}@keyframes pxi-ai-table-t{0%,60%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(.4px,.4px) scale(1.02)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-table .h{animation:pxi-ai-table-h .85s}@keyframes pxi-ai-table-h{0%,16%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}17%{stroke-dashoffset:-1;opacity:1}17.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}46%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-table .v{animation:pxi-ai-table-v .85s}@keyframes pxi-ai-table-v{0%,14%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}15%{stroke-dashoffset:-1;opacity:1}15.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}35%{opacity:1}60%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-table .s{animation:pxi-ai-table-s .85s}@keyframes pxi-ai-table-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:rotate(-90deg) scale(0)}50%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(8deg) scale(1.2)}90%{transform:rotate(-1deg) scale(.97)}}}.pxi-ai-table [pathLength]{stroke-dasharray:1}";
  const shapes = "<g class=\"t\"><path d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path class=\"h\" pathLength=\"1\" d=\"M3 9H21\"/><path class=\"v\" pathLength=\"1\" d=\"M9 9V21\"/></g><path class=\"s\" d=\"M15 11.5Q15.84 14.16 18.5 15Q15.84 15.84 15 18.5Q14.16 15.84 11.5 15Q14.16 14.16 15 11.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-table" {css} {shapes} {...props} />
