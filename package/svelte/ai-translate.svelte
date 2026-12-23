<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-translate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-translate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-translate .a{animation:pxi-ai-translate-a .85s}@keyframes pxi-ai-translate-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(1.6px,1.6px) scale(.9)}34%{transform:translate(1.6px,1.6px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-.6px,-.5px) scale(1.04)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-translate .b{animation:pxi-ai-translate-b .85s}@keyframes pxi-ai-translate-b{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translate(-1.4px,-1.2px) scale(.9)}42%{transform:translate(-1.4px,-1.2px) scale(.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translate(.6px,.5px) scale(1.06)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-translate .s{animation:pxi-ai-translate-s .85s}@keyframes pxi-ai-translate-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:translate(-1.5px,1.5px) rotate(-45deg) scale(.5)}42%{transform:translate(-1.5px,1.5px) rotate(-45deg) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(90deg) scale(1.2)}84%{transform:rotate(90deg) scale(.96)}100%{transform:rotate(90deg)}}}";
  const shapes = "<g class=\"a\"><path d=\"M2.75 6.25H12.25M7.5 6.25V3.75M10.25 6.25C9.5 10.5 7 13.5 3.25 15.25M5 9.5C6.2 12 8.4 14 11.25 15\"/></g><g class=\"b\"><path d=\"M12 21L15.61 12.72A0.7 0.7 0 0 1 16.89 12.72L20.5 21M13.6 17.5H18.9\"/></g><path class=\"s\" d=\"M18.5 2.25Q19.22 4.53 21.5 5.25Q19.22 5.97 18.5 8.25Q17.78 5.97 15.5 5.25Q17.78 4.53 18.5 2.25Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-translate" {css} {shapes} {...props} />
