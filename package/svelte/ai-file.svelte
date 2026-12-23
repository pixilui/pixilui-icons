<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-file{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-file *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-file .p{animation:pxi-ai-file-p .9s}@keyframes pxi-ai-file-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateY(.6px) scale(1.01,.98)}62%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:translateY(-.7px)}90%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-file .l{animation:pxi-ai-file-l .9s}@keyframes pxi-ai-file-l{0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}15%,26%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}27%{opacity:1}58%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-file .s{animation:pxi-ai-file-s .9s}@keyframes pxi-ai-file-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-3.2px,3px) rotate(-90deg) scale(.62);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(3.4px,3px) rotate(90deg) scale(.62);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.7px) rotate(200deg) scale(1.14)}100%{transform:rotate(180deg)}}}.pxi-ai-file [pathLength]{stroke-dasharray:1}.pxi-ai-file .p{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"p\"><path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path d=\"M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/></g><path class=\"l\" pathLength=\"1\" d=\"M8.25 17.9H15.75\"/><path class=\"s\" d=\"M12 9.2Q12.82 11.78 15.4 12.6Q12.82 13.42 12 16Q11.18 13.42 8.6 12.6Q11.18 11.78 12 9.2Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-file" {css} {shapes} {...props} />
