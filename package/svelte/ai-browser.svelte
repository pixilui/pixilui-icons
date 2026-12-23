<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-browser{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-browser *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-browser .w{animation:pxi-ai-browser-w .85s}@keyframes pxi-ai-browser-w{0%,56%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(.7px) scale(1.02,.97)}86%{transform:translateY(-.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-browser .d{animation:pxi-ai-browser-d .6s calc(var(--i)*110ms)}@keyframes pxi-ai-browser-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-.9px) scale(1.3)}62%{transform:translateY(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-browser .s{animation:pxi-ai-browser-s .85s}@keyframes pxi-ai-browser-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(2.5px) scale(.4);opacity:0}30%{transform:translateY(-5px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{opacity:1}60%{transform:translateY(1px) scale(1.12,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:translateY(-.6px)}}}.pxi-ai-browser .w{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<g class=\"w\"><path d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16ZM3 8.75H21\"/></g><path class=\"d\" style=\"--i:0\" d=\"M5.95 5.95a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.25 5.95L6.26 5.95\"/><path class=\"d\" style=\"--i:1\" d=\"M8.7 5.95a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM9 5.95L9.01 5.95\"/><path class=\"s\" d=\"M12 11.3Q12.86 14.04 15.6 14.9Q12.86 15.76 12 18.5Q11.14 15.76 8.4 14.9Q11.14 14.04 12 11.3Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-browser" {css} {shapes} {...props} />
