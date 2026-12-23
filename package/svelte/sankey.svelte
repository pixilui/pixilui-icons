<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sankey{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sankey *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sankey .l{animation:pxi-sankey-l .72s calc(var(--i)*90ms)}@keyframes pxi-sankey-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}25%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sankey .s{animation:pxi-sankey-s .95s}@keyframes pxi-sankey-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1,.6)}22%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:scale(1,1.1)}66%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sankey .n{animation:pxi-sankey-n .64s calc(var(--i)*110ms)}@keyframes pxi-sankey-n{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:scale(0)}58%{transform:scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:scale(1.4)}100%{transform:scale(1)}}}.pxi-sankey [pathLength]{stroke-dasharray:1}.pxi-sankey .s{transform-box:view-box;transform-origin:3.6px 12px}";
  const shapes = "<path class=\"s\" d=\"M3.6 6.75V17.25\"/><path class=\"l\" pathLength=\"1\" style=\"--i:0\" d=\"M6.75 12H9C13 12 11 6 16 6\"/><path class=\"l\" pathLength=\"1\" style=\"--i:1\" d=\"M9 12C13 12 11 18 16 18\"/><path class=\"n\" style=\"--i:0\" d=\"M16.5 6a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z\"/><path class=\"n\" style=\"--i:1\" d=\"M16.5 18a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sankey" {css} {shapes} {...props} />
