<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-scan{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-scan *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-scan .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 120ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-scan .c{animation:pxi-ai-scan-in .55s}@keyframes pxi-ai-scan-in{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translate(calc(var(--x)*-1.8px),calc(var(--y)*-1.8px))}65%{transform:translate(calc(var(--x)*.4px),calc(var(--y)*.4px))}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}";
  const shapes = "<path class=\"c\" style=\"--x:-1;--y:1\" d=\"M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16\"/><path class=\"c\" style=\"--x:1;--y:1\" d=\"M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16\"/><path class=\"c\" style=\"--x:-1;--y:-1\" d=\"M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8\"/><path class=\"c\" style=\"--x:1;--y:-1\" d=\"M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8\"/><g class=\"k\" style=\"--i:0\"><path d=\"M10.25 9.5Q11.13 12.62 14.25 13.5Q11.13 14.38 10.25 17.5Q9.37 14.38 6.25 13.5Q9.37 12.62 10.25 9.5Z\"/></g><g class=\"k\" style=\"--i:1\"><path d=\"M15.75 6Q16.29 7.71 18 8.25Q16.29 8.79 15.75 10.5Q15.21 8.79 13.5 8.25Q15.21 7.71 15.75 6Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-scan" {css} {shapes} {...props} />
