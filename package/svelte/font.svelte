<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-font{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-font *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-font .a{animation:pxi-font-a 1s}@keyframes pxi-font-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:skewX(-20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:skewX(0deg) scale(.55,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:skewX(0deg) scale(1.18,.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:scale(.98,1.02)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-font .s{animation:pxi-font-s 1s}@keyframes pxi-font-s{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{transform:scale(1.12,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}36%{transform:scale(.6,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:scale(1.15,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}.pxi-font .a{transform-box:view-box;transform-origin:12px 19.75px}.pxi-font .s{transform-box:view-box;transform-origin:12px 19.75px}";
  const shapes = "<g class=\"a\"><path d=\"M5.75 19.75L11.26 5.87A0.8 0.8 0 0 1 12.74 5.87L18.25 19.75M8.2 14H15.8\"/></g><path class=\"s\" d=\"M3.75 19.75H7.75M16.25 19.75H20.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="font" {css} {shapes} {...props} />
