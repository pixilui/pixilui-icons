<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-gateway{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-gateway *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-gateway .l{animation:pxi-ai-gateway-l 1.1s}@keyframes pxi-ai-gateway-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(-2.8px)}58%{transform:translateX(-2.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(.5px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-gateway .r{animation:pxi-ai-gateway-r 1.1s}@keyframes pxi-ai-gateway-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translateX(2.8px)}58%{transform:translateX(2.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-.5px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-gateway .s{animation:pxi-ai-gateway-s 1.1s}@keyframes pxi-ai-gateway-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateY(1px) scale(.85);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translateY(-7px) scale(.5);opacity:0}39%{transform:translateY(7px) scale(.5);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}70%{transform:translateY(-.8px) rotate(96deg) scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-gateway .s{transform-box:view-box;transform-origin:12px 14.25px}";
  const shapes = "<path d=\"M3 21.25V11.25A9 9 0 0 1 21 11.25V21.25M1.75 21.25H22.25\"/><path class=\"l\" d=\"M7.25 21.25V11.75A4.75 4.75 0 0 1 9.4 7.8\"/><path class=\"r\" d=\"M16.75 21.25V11.75A4.75 4.75 0 0 0 14.6 7.8\"/><path class=\"s\" d=\"M12 11.25Q12.6 13.65 15 14.25Q12.6 14.85 12 17.25Q11.4 14.85 9 14.25Q11.4 13.65 12 11.25Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-gateway" {css} {shapes} {...props} />
