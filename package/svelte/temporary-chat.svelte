<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-temporary-chat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-temporary-chat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-temporary-chat .s{animation:pxi-temporary-chat-s .62s calc(var(--i)*60ms)}@keyframes pxi-temporary-chat-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:scale(.2);opacity:0}44%{transform:scale(.2);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{opacity:1}78%{transform:scale(1.15)}100%{transform:scale(1)}}}";
  const shapes = "<path class=\"s\" style=\"--i:0\" d=\"M2.75 12.5V9.5\"/><path class=\"s\" style=\"--i:1\" d=\"M3.4 5.6A5 5 0 0 1 7 3.05\"/><path class=\"s\" style=\"--i:2\" d=\"M10.75 3H13.75\"/><path class=\"s\" style=\"--i:3\" d=\"M17.2 3.1A5 5 0 0 1 20.7 5.8\"/><path class=\"s\" style=\"--i:4\" d=\"M21.25 9.4V12.25\"/><path class=\"s\" style=\"--i:5\" d=\"M20.5 15.5A5 5 0 0 1 17 18.15\"/><path class=\"s\" style=\"--i:6\" d=\"M13.6 18.25H10.6\"/><path class=\"s\" style=\"--i:7\" d=\"M7.4 18.75L4.1 21.35A.8 .8 0 0 1 2.75 20.7V16.4\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="temporary-chat" {css} {shapes} {...props} />
