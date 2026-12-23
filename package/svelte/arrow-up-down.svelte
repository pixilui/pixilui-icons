<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-up-down{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-up-down *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up-down .a{animation:pxi-arrow-up-down-a .8s}@keyframes pxi-arrow-up-down-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(0,6.5px)}36%{transform:translate(0,6.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(0,-2.2px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up-down .b{animation:pxi-arrow-up-down-b .8s}@keyframes pxi-arrow-up-down-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(0,-6.5px)}36%{transform:translate(0,-6.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(0,2.2px)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up-down .l{animation:pxi-arrow-up-down-l .8s}@keyframes pxi-arrow-up-down-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(1,0.25)}36%{transform:scale(1,0.25);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1,1.22)}82%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M12 2.75L12 21.25\"/><path class=\"a\" d=\"M16.75 7.25L12.71 3.21A1 1 0 0 0 11.29 3.21L7.25 7.25\"/><path class=\"b\" d=\"M16.75 16.75L12.71 20.79A1 1 0 0 1 11.29 20.79L7.25 16.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-up-down" {css} {shapes} {...props} />
