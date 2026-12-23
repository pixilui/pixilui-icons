<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-text-to-speech{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-text-to-speech *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-speech .w{animation:pxi-text-to-speech-w .85s calc(var(--i)*50ms)}@keyframes pxi-text-to-speech-w{0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}26%{stroke-dashoffset:-1;opacity:1}27%,54%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{opacity:1}92%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-text-to-speech .v{animation:pxi-text-to-speech-v .85s calc(var(--i)*60ms)}@keyframes pxi-text-to-speech-v{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:scale(1,1.35)}60%{transform:scale(1,.7)}74%{transform:scale(1,1.15)}88%{transform:scale(1,.96)}}}.pxi-text-to-speech [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"w\" pathLength=\"1\" style=\"--i:0\" d=\"M2.75 7H10.5\"/><path class=\"w\" pathLength=\"1\" style=\"--i:1\" d=\"M2.75 12H10.5\"/><path class=\"w\" pathLength=\"1\" style=\"--i:2\" d=\"M2.75 17H7.25\"/><path class=\"v\" style=\"--i:0\" d=\"M14.75 8.75L14.75 15.25\"/><path class=\"v\" style=\"--i:1\" d=\"M18 6L18 18\"/><path class=\"v\" style=\"--i:2\" d=\"M21.25 10.25L21.25 13.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="text-to-speech" {css} {shapes} {...props} />
