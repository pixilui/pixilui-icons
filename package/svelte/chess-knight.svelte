<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-chess-knight{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chess-knight *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chess-knight .k{animation:pxi-chess-knight-k 1s}@keyframes pxi-chess-knight-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:scale(1.1,.8);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:translate(1.6px,-2.6px) rotate(-16deg) scale(.94,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:translateY(.8px) rotate(0deg) scale(1.1,.82);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.6px) scale(.98,1.04)}84%{transform:none}}}.pxi-chess-knight .k{transform-box:view-box;transform-origin:12px 21.25px}";
  const shapes = "<g class=\"k\"><path d=\"M8.25 17.5C8.25 14 11.5 13 11.5 10C10 11 8.5 11.25 7.4 12.6A1.6 1.6 0 0 1 5.2 12.9L4.6 12.4A1.6 1.6 0 0 1 4.4 10.4L8 5.4L8.25 2.75L11 4.25C16 4.25 18.75 8 18.75 13.5C18.75 15 18.5 16.3 18 17.5\"/><path d=\"M9.9 7.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM10.2 7.6L10.21 7.6\"/><path d=\"M7.25 17.5H18.75L19.5 21.25H6.5Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="chess-knight" {css} {shapes} {...props} />
