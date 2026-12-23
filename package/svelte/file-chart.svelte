<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-file-chart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-file-chart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-chart .b{animation:pxi-file-chart-b .6s calc(var(--i)*100ms)}@keyframes pxi-file-chart-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}24%{transform:scale(1,.08)}32%{transform:scale(1,.08);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:scale(1,1.35)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-file-chart .p{animation:pxi-file-chart-p .95s}@keyframes pxi-file-chart-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(1px) scale(1.04,.93)}34%{transform:translateY(1px) scale(1.04,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.6px) scale(.98,1.03)}78%{transform:translateY(.2px)}92%{transform:none}}}.pxi-file-chart .p{transform-box:view-box;transform-origin:12px 21.5px}.pxi-file-chart .b{transform-box:view-box;transform-origin:12px 18px}";
  const shapes = "<g class=\"p\"><path d=\"M4.25 6.75A4.25 4.25 0 0 1 8.5 2.5L12.75 2.5A1.2 1.2 0 0 1 13.6 2.85L19.4 8.65A1.2 1.2 0 0 1 19.75 9.5L19.75 17.25A4.25 4.25 0 0 1 15.5 21.5L8.5 21.5A4.25 4.25 0 0 1 4.25 17.25Z\"/><path class=\"f\" d=\"M13.25 2.75L13.25 7A2 2 0 0 0 15.25 9L19.5 9\"/></g><path class=\"b\" style=\"--i:0\" d=\"M8.25 18V15.5\"/><path class=\"b\" style=\"--i:1\" d=\"M12 18V12.5\"/><path class=\"b\" style=\"--i:2\" d=\"M15.75 18V14.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="file-chart" {css} {shapes} {...props} />
