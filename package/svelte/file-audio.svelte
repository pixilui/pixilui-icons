<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-file-audio{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-audio *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-audio .v{animation:pxi-file-audio-v .75s calc(var(--i)*60ms)}@keyframes pxi-file-audio-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:scale(1,1.35)}50%{transform:scale(1,.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,1.25)}84%{transform:scale(1,.92)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-audio .p{animation:pxi-file-audio-p .9s}@keyframes pxi-file-audio-p{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}20%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:translateY(-.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:translateY(-.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}}.pxi-file-audio .p{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"p\"><path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path class=\"f\" d=\"M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/></g><path class=\"v\" style=\"--i:0\" d=\"M8 14L8 16\"/><path class=\"v\" style=\"--i:1\" d=\"M10.7 12L10.7 18\"/><path class=\"v\" style=\"--i:2\" d=\"M13.4 13.25L13.4 16.75\"/><path class=\"v\" style=\"--i:3\" d=\"M16.1 14.25L16.1 15.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="file-audio" {css} {shapes} {...props} />
