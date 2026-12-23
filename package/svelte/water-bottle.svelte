<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-water-bottle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-water-bottle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-water-bottle .b{animation:pxi-water-bottle-b 1.05s}@keyframes pxi-water-bottle-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:translateY(-1px) rotate(-22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:rotate(20deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(-1px) rotate(-16deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-water-bottle .w{animation:pxi-water-bottle-w 1.05s}@keyframes pxi-water-bottle-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}14%{transform:skewY(27deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:skewY(-26deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewY(22deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:skewY(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:skewY(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}94%{transform:none}}}.pxi-water-bottle .b{transform-box:view-box;transform-origin:12px 21.5px}.pxi-water-bottle .w{transform-box:view-box;transform-origin:12px 13.5px}";
  const shapes = "<g class=\"b\"><path d=\"M9.75 2.5H14.25V5.25H9.75ZM9.75 5.25C9.75 7.4 7.25 7.75 7.25 10.5V18.5A3 3 0 0 0 10.25 21.5H13.75A3 3 0 0 0 16.75 18.5V10.5C16.75 7.75 14.25 7.4 14.25 5.25\"/><path class=\"w\" d=\"M7.25 13.5C8.9 12.5 10.4 12.5 12 13.5C13.6 14.5 15.1 14.5 16.75 13.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="water-bottle" {css} {shapes} {...props} />
