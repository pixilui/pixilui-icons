<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-wheelchair{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-wheelchair *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wheelchair .m{animation:pxi-wheelchair-m 1s}@keyframes pxi-wheelchair-m{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1.8px) rotate(-5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateX(3px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(-.4px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wheelchair .w{animation:pxi-wheelchair-w 1s}@keyframes pxi-wheelchair-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-34deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(38deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-wheelchair .h{animation:pxi-wheelchair-h 1s}@keyframes pxi-wheelchair-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-1px);animation-timing-function:cubic-bezier(.45,0,.2,1)}48%{transform:translate(1.4px,.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-wheelchair .w{transform-box:view-box;transform-origin:9.4px 15.9px}.pxi-wheelchair .m{transform-box:view-box;transform-origin:10px 21px}";
  const shapes = "<g class=\"m\"><path class=\"h\" d=\"M7.85 3.9a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z\"/><path d=\"M9.75 7.75V12.5H14.75L17 18.25H19.5M9.75 9.75H14\"/><g class=\"w\"><path d=\"M6.9 11A5.25 5.25 0 1 0 14.3 17.75\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="wheelchair" {css} {shapes} {...props} />
