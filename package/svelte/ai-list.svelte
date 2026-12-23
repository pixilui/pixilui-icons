<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-list{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-list *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-list .l{animation:pxi-ai-list-l .62s calc(var(--i)*110ms)}@keyframes pxi-ai-list-l{0%,10%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{stroke-dashoffset:-1;opacity:1}26.1%,34%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{opacity:1}84%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-list .s{animation:pxi-ai-list-s .95s}@keyframes pxi-ai-list-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(-.8px) scale(1.15);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(7px) rotate(90deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translateY(14px) rotate(180deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateY(-.8px) rotate(360deg) scale(1.1)}100%{transform:rotate(360deg)}}}.pxi-ai-list [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"l\" pathLength=\"1\" style=\"--i:0\" d=\"M10.5 5H21\"/><path class=\"l\" pathLength=\"1\" style=\"--i:1\" d=\"M3 12H21\"/><path class=\"l\" pathLength=\"1\" style=\"--i:2\" d=\"M3 19H15\"/><path class=\"s\" d=\"M5.4 1.4Q6.26 4.14 9 5Q6.26 5.86 5.4 8.6Q4.54 5.86 1.8 5Q4.54 4.14 5.4 1.4Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-list" {css} {shapes} {...props} />
