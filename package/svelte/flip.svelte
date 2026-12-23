<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-flip{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-flip *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flip .a{animation:pxi-flip-a .85s}@keyframes pxi-flip-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(-1.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(-.98,1)}100%{transform:scale(-1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flip .b{animation:pxi-flip-b .85s}@keyframes pxi-flip-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:scale(-1.08,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:scale(-.98,1)}100%{transform:scale(-1,1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-flip .l{animation:pxi-flip-l .85s}@keyframes pxi-flip-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:scale(1,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:scale(1,1.06)}80%{transform:none}}}.pxi-flip .a{transform-box:view-box;transform-origin:12px 12px}.pxi-flip .b{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"l\" d=\"M12 2.75V21.25\"/><path class=\"a\" d=\"M6.3 9.98A1.3 1.3 0 0 1 8.75 10.58L8.75 17.45A1.3 1.3 0 0 1 7.45 18.75L3.89 18.75A1.3 1.3 0 0 1 2.73 16.85Z\"/><path class=\"b\" d=\"M15.25 10.58A1.3 1.3 0 0 1 17.7 9.98L21.27 16.85A1.3 1.3 0 0 1 20.11 18.75L16.55 18.75A1.3 1.3 0 0 1 15.25 17.45Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="flip" {css} {shapes} {...props} />
