<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-audio{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-audio *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-audio .v{animation:pxi-ai-audio-v .52s calc(var(--i)*75ms)}@keyframes pxi-ai-audio-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:scale(1,.45);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:scale(1,1.3)}78%{transform:scale(1,.92)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-audio .s{animation:pxi-ai-audio-s .9s}@keyframes pxi-ai-audio-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-20deg) scale(.7)}44%{transform:rotate(-20deg) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translate(.6px,-.6px) rotate(90deg) scale(1.25)}82%{transform:rotate(90deg) scale(.95)}100%{transform:rotate(90deg)}}}";
  const shapes = "<path class=\"v\" style=\"--i:0\" d=\"M3.25 12.5L3.25 15.5\"/><path class=\"v\" style=\"--i:1\" d=\"M7.25 9L7.25 19\"/><path class=\"v\" style=\"--i:2\" d=\"M11.25 6.75L11.25 21.25\"/><path class=\"v\" style=\"--i:3\" d=\"M15.25 10.75L15.25 17.25\"/><path class=\"v\" style=\"--i:4\" d=\"M19.25 12.5L19.25 15.5\"/><path class=\"s\" d=\"M18.25 1.75Q19.09 4.41 21.75 5.25Q19.09 6.09 18.25 8.75Q17.41 6.09 14.75 5.25Q17.41 4.41 18.25 1.75Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-audio" {css} {shapes} {...props} />
