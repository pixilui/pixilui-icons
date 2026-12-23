<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-pen-tool{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-pen-tool *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pen-tool .n{animation:pxi-pen-tool-n .9s}@keyframes pxi-pen-tool-n{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translate(-3.4px,.9px) rotate(-7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:translate(3.4px,.9px) rotate(7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translate(-.3px,-.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-pen-tool .l{animation:pxi-pen-tool-l .9s}@keyframes pxi-pen-tool-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,22%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}23%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}}.pxi-pen-tool [pathLength]{stroke-dasharray:1}.pxi-pen-tool .n{transform-box:view-box;transform-origin:12px 17.5px}";
  const shapes = "<g class=\"n\"><path d=\"M11.15 3.38A1 1 0 0 1 12.85 3.38L17.79 11.41A2 2 0 0 1 17.84 13.42L15.88 16.98A1 1 0 0 1 15.01 17.5L8.99 17.5A1 1 0 0 1 8.12 16.98L6.16 13.42A2 2 0 0 1 6.21 11.41Z\"/><path d=\"M12 2.75V10.25M10.5 11.75a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z\"/></g><path class=\"l\" pathLength=\"1\" d=\"M7 21.25H17\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="pen-tool" {css} {shapes} {...props} />
