<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-voice-orb{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-voice-orb *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-orb .v{animation:pxi-voice-orb-v .82s calc(var(--i)*60ms)}@keyframes pxi-voice-orb-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1,.3);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1,1.7);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(1,.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-voice-orb .r{animation:pxi-voice-orb-r 1.05s}@keyframes pxi-voice-orb-r{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(.93);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:scale(.95);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:scale(1.04);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}";
  const shapes = "<path class=\"r\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"v\" style=\"--i:0\" d=\"M7.75 10.75L7.75 13.25\"/><path class=\"v\" style=\"--i:1\" d=\"M10.6 8.1L10.6 15.9\"/><path class=\"v\" style=\"--i:2\" d=\"M13.4 9.4L13.4 14.6\"/><path class=\"v\" style=\"--i:3\" d=\"M16.25 10.75L16.25 13.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="voice-orb" {css} {shapes} {...props} />
