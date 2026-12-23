<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-swimming{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-swimming *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swimming .s{animation:pxi-swimming-s 1.1s}@keyframes pxi-swimming-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:translate(-2.6px,1.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:translate(1.8px,-1.2px) rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swimming .a{animation:pxi-swimming-a 1.1s}@keyframes pxi-swimming-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}24%{transform:scale(1,.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.05,1.2);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swimming .w{animation:pxi-swimming-w 1.1s}@keyframes pxi-swimming-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(-1.4px) scale(1,-.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translateX(1.2px) scale(1,1.4);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-swimming .v{animation:pxi-swimming-v 1.1s}@keyframes pxi-swimming-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateX(8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-swimming .a{transform-box:view-box;transform-origin:10.25px 13.25px}";
  const shapes = "<g class=\"s\"><path d=\"M15.5 7.9a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/><path class=\"a\" d=\"M5.5 13.25L10.25 6.75L15 13.25\"/></g><path class=\"w\" d=\"M2 17.25C4 15.6 6 15.6 8 17.25C10 18.9 12 18.9 14 17.25C16 15.6 18 15.6 20 17.25C20.7 17.8 21.3 18.2 22 18.4\"/><path class=\"v\" d=\"M4 21.5C5.6 20.5 7.1 20.7 8.7 21.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="swimming" {css} {shapes} {...props} />
