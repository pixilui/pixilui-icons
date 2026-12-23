<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-text{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-text *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-text .l{animation:pxi-ai-text-l .7s calc(var(--i)*130ms)}@keyframes pxi-ai-text-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}28%{transform:translateX(3px) scale(0,1)}36%{transform:translateX(0) scale(0,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:scale(1.08,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-text .s{animation:pxi-ai-text-s 1.05s}@keyframes pxi-ai-text-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:scale(.15)}44%{transform:rotate(-90deg) scale(.15);animation-timing-function:cubic-bezier(.23,1,.32,1)}70%{transform:rotate(8deg) scale(1.14)}90%{transform:none}}}.pxi-ai-text .l{transform-box:view-box;transform-origin:3px 12px}.pxi-ai-text .s{transform-box:view-box;transform-origin:17px 16px}";
  const shapes = "<path class=\"l\" style=\"--i:0\" d=\"M3 5.25H21\"/><path class=\"l\" style=\"--i:1\" d=\"M3 11.75H11.25\"/><path class=\"l\" style=\"--i:2\" d=\"M3 18.25H9\"/><path class=\"s\" d=\"M17 11.1Q17.98 15.02 21.9 16Q17.98 16.98 17 20.9Q16.02 16.98 12.1 16Q16.02 15.02 17 11.1Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-text" {css} {shapes} {...props} />
