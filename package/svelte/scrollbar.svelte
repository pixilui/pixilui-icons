<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-scrollbar{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-scrollbar *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scrollbar .k{animation:pxi-scrollbar-k 1.2s}@keyframes pxi-scrollbar-k{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateY(8.5px)}46%{transform:translateY(8.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(-.4px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scrollbar .a{animation:pxi-scrollbar-a 1.2s}@keyframes pxi-scrollbar-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(-4px);opacity:0;animation-timing-function:steps(1)}27%{transform:translateY(-4px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}54%{transform:translateY(-4px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translateY(0);opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scrollbar .b{animation:pxi-scrollbar-b 1.2s}@keyframes pxi-scrollbar-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateY(-7px) scale(1.43,1)}46%{transform:translateY(-7px) scale(1.43,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-scrollbar .c{animation:pxi-scrollbar-c 1.2s}@keyframes pxi-scrollbar-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateY(-7px) scale(.7,1)}46%{transform:translateY(-7px) scale(.7,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:none}}}.pxi-scrollbar .b{transform-box:view-box;transform-origin:2.5px 12px}.pxi-scrollbar .c{transform-box:view-box;transform-origin:2.5px 19px}";
  const shapes = "<path class=\"t\" d=\"M17 5A2.5 2.5 0 0 1 19.5 2.5L19.5 2.5A2.5 2.5 0 0 1 22 5L22 19A2.5 2.5 0 0 1 19.5 21.5L19.5 21.5A2.5 2.5 0 0 1 17 19Z\"/><path class=\"k\" d=\"M19.5 6V9.5\"/><path class=\"a\" d=\"M2.5 5H12.5\"/><path class=\"b\" d=\"M2.5 12H9.5\"/><path class=\"c\" d=\"M2.5 19H12.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="scrollbar" {css} {shapes} {...props} />
