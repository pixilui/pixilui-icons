<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-gantt{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-gantt *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gantt .a{animation:pxi-gantt-a .9s}@keyframes pxi-gantt-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(3px)}50%{transform:translateX(3px);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gantt .b{animation:pxi-gantt-b .9s}@keyframes pxi-gantt-b{0%,14%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translateX(2.6px)}54%{transform:translateX(2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-gantt .c{animation:pxi-gantt-c .9s}@keyframes pxi-gantt-c{0%,26%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{transform:translateX(1.8px)}58%{transform:translateX(1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:translateX(-.3px);animation-timing-function:cubic-bezier(.23,1,.32,1)}}}";
  const shapes = "<path d=\"M3 3V21\"/><path class=\"a\" d=\"M6.25 5.45A1.7 1.7 0 0 1 7.95 3.75L13.05 3.75A1.7 1.7 0 0 1 14.75 5.45L14.75 5.8A1.7 1.7 0 0 1 13.05 7.5L7.95 7.5A1.7 1.7 0 0 1 6.25 5.8Z\"/><path class=\"b\" d=\"M9.75 11.8A1.7 1.7 0 0 1 11.45 10.1L16.55 10.1A1.7 1.7 0 0 1 18.25 11.8L18.25 12.15A1.7 1.7 0 0 1 16.55 13.85L11.45 13.85A1.7 1.7 0 0 1 9.75 12.15Z\"/><path class=\"c\" d=\"M12.75 18.2A1.7 1.7 0 0 1 14.45 16.5L19.55 16.5A1.7 1.7 0 0 1 21.25 18.2L21.25 18.55A1.7 1.7 0 0 1 19.55 20.25L14.45 20.25A1.7 1.7 0 0 1 12.75 18.55Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="gantt" {css} {shapes} {...props} />
