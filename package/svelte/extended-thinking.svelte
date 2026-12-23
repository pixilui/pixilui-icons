<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-extended-thinking{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-extended-thinking *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-extended-thinking .h{animation:pxi-extended-thinking-h 1.25s}@keyframes pxi-extended-thinking-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(360deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-extended-thinking .c{animation:pxi-extended-thinking-c 1.25s}@keyframes pxi-extended-thinking-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.86);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:scale(1.07);animation-timing-function:cubic-bezier(.45,0,.2,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-extended-thinking .d{animation:pxi-extended-thinking-d .6s calc(var(--i)*120ms)}@keyframes pxi-extended-thinking-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.4)}100%{transform:scale(1)}}}.pxi-extended-thinking .h{transform-box:view-box;transform-origin:12px 10.25px}.pxi-extended-thinking .c{transform-box:view-box;transform-origin:9px 15.5px}";
  const shapes = "<g class=\"c\"><path d=\"M7.6 15.5A4.4 4.4 0 0 1 5.6 7.6A5.4 5.4 0 0 1 15.6 5A5.3 5.3 0 0 1 17.6 15.5Z\"/><path class=\"h\" d=\"M12 6.75V10.25L14.25 11.6\"/></g><path class=\"d\" style=\"--i:1\" d=\"M6.15 18.9a1.1 1.1 0 1 1 2.2 0a1.1 1.1 0 1 1 -2.2 0Z\"/><path class=\"d\" style=\"--i:0\" d=\"M3.7 21.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4 21.6L4.01 21.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="extended-thinking" {css} {shapes} {...props} />
