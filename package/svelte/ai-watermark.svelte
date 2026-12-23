<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-watermark{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-watermark *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-watermark .d{animation:pxi-ai-watermark-d 1.05s}@keyframes pxi-ai-watermark-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(-2.4px) scale(.95,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translateY(.8px) scale(1.1,.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(-.6px) scale(.97,1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-watermark .s{animation:pxi-ai-watermark-s 1.05s}@keyframes pxi-ai-watermark-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(.3);opacity:0}38%{transform:rotate(-90deg) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}72%{transform:rotate(6deg) scale(1.2)}90%{transform:none}}}.pxi-ai-watermark .d{transform-box:view-box;transform-origin:12px 21.6px}";
  const shapes = "<g class=\"d\"><path d=\"M12 2.25C12 2.25 4.75 9.4 4.75 14.4A7.25 7.25 0 0 0 19.25 14.4C19.25 9.4 12 2.25 12 2.25Z\"/><path class=\"s\" d=\"M12 10.4Q12.91 13.29 15.8 14.2Q12.91 15.11 12 18Q11.09 15.11 8.2 14.2Q11.09 13.29 12 10.4Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-watermark" {css} {shapes} {...props} />
