<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-left-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-left-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-left-right .a{animation:pxi-arrow-left-right-a .8s}@keyframes pxi-arrow-left-right-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(6.5px,0)}36%{transform:translate(6.5px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(-2.2px,0)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-left-right .b{animation:pxi-arrow-left-right-b .8s}@keyframes pxi-arrow-left-right-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-6.5px,0)}36%{transform:translate(-6.5px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translate(2.2px,0)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-left-right .l{animation:pxi-arrow-left-right-l .8s}@keyframes pxi-arrow-left-right-l{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:scale(0.25,1)}36%{transform:scale(0.25,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:scale(1.22,1)}82%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M2.75 12L21.25 12\"/><path class=\"a\" d=\"M7.25 7.25L3.21 11.29A1 1 0 0 0 3.21 12.71L7.25 16.75\"/><path class=\"b\" d=\"M16.75 7.25L20.79 11.29A1 1 0 0 1 20.79 12.71L16.75 16.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-left-right" {css} {shapes} {...props} />
