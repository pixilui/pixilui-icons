<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-volume-off{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-volume-off *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-off .u{animation:pxi-volume-off-u .8s}@keyframes pxi-volume-off-u{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,24%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}25%{opacity:1}40%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-off .v{animation:pxi-volume-off-v .8s}@keyframes pxi-volume-off-v{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,36%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}37%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-off .s{animation:pxi-volume-off-s .8s}@keyframes pxi-volume-off-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.05)}36%{transform:scale(1.05);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(.92,.94)}82%{transform:scale(1.01)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-off .x{animation:pxi-volume-off-x .8s}@keyframes pxi-volume-off-x{0%,46%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.18)}82%{transform:scale(.98)}}}.pxi-volume-off [pathLength]{stroke-dasharray:1}.pxi-volume-off .s{transform-box:view-box;transform-origin:2.25px 12px}";
  const shapes = "<path class=\"s\" d=\"M2.25 10.4A1.9 1.9 0 0 1 4.15 8.5L5.83 8.5A1.2 1.2 0 0 0 6.58 8.24L11.07 4.68A1.5 1.5 0 0 1 13.5 5.85L13.5 18.15A1.5 1.5 0 0 1 11.07 19.32L6.58 15.76A1.2 1.2 0 0 0 5.83 15.5L4.15 15.5A1.9 1.9 0 0 1 2.25 13.6Z\"/><g class=\"x\"><path class=\"u\" pathLength=\"1\" d=\"M17.25 9.5L22.25 14.5\"/><path class=\"v\" pathLength=\"1\" d=\"M22.25 9.5L17.25 14.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="volume-off" {css} {shapes} {...props} />
