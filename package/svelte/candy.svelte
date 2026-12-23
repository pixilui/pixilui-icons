<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-candy{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-candy *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candy .a{animation:pxi-candy-a 1s}@keyframes pxi-candy-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-48deg) scale(.8)}30%{transform:rotate(-48deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(28deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candy .b{animation:pxi-candy-b 1s}@keyframes pxi-candy-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-48deg) scale(.8)}30%{transform:rotate(-48deg) scale(.8);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(28deg) scale(1.1);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(-8deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-candy .c{animation:pxi-candy-c 1s}@keyframes pxi-candy-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(90deg) scale(.82)}30%{transform:rotate(90deg) scale(.82);animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:rotate(-50deg) scale(1.14);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:rotate(10deg) scale(1);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-candy .a{transform-box:view-box;transform-origin:8.6px 15.4px}.pxi-candy .b{transform-box:view-box;transform-origin:15.4px 8.6px}.pxi-candy .c{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"c\"><path d=\"M7.25 12a4.75 4.75 0 1 1 9.5 0a4.75 4.75 0 1 1 -9.5 0Z\"/><path d=\"M9 15.6C9.4 12.6 11.8 9.6 15.2 8.5\"/></g><path class=\"a\" d=\"M8.6 15.4L7.5 20.25L5.9 18.1L3.75 16.5L8.6 15.4\"/><path class=\"b\" d=\"M15.4 8.6L16.5 3.75L18.1 5.9L20.25 7.5L15.4 8.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="candy" {css} {shapes} {...props} />
