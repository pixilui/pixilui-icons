<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-smartphone{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-smartphone *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smartphone .s{animation:pxi-smartphone-s .9s}@keyframes pxi-smartphone-s{0%{animation-timing-function:ease-in-out}6%{transform:translateX(-.8px) rotate(-5deg);animation-timing-function:ease-in-out}12%{transform:translateX(.8px) rotate(5deg);animation-timing-function:ease-in-out}18%{transform:translateX(-.7px) rotate(-4deg);animation-timing-function:ease-in-out}24%{transform:translateX(.6px) rotate(4deg);animation-timing-function:ease-in-out}30%{transform:translateX(-.3px) rotate(-2deg);animation-timing-function:ease-in-out}38%,46%{transform:none;animation-timing-function:ease-in-out}52%{transform:translateX(-.7px) rotate(-4deg);animation-timing-function:ease-in-out}58%{transform:translateX(.7px) rotate(4deg);animation-timing-function:ease-in-out}64%{transform:translateX(-.5px) rotate(-3deg);animation-timing-function:ease-in-out}70%{transform:translateX(.4px) rotate(2deg);animation-timing-function:ease-in-out}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-smartphone .l{animation:pxi-smartphone-l .9s}@keyframes pxi-smartphone-l{0%,30%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:scale(.4,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:scale(1.2,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:none}}}.pxi-smartphone .s{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"s\"><path d=\"M5.5 6A4 4 0 0 1 9.5 2L14.5 2A4 4 0 0 1 18.5 6L18.5 18A4 4 0 0 1 14.5 22L9.5 22A4 4 0 0 1 5.5 18Z\"/><path class=\"l\" d=\"M10.75 18.75H13.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="smartphone" {css} {shapes} {...props} />
