<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-crop{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-crop *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-crop .a{animation:pxi-crop-a .8s}@keyframes pxi-crop-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(-1px,1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(1.7px,-1.7px)}50%{transform:translate(1.7px,-1.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(-.3px,.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-crop .b{animation:pxi-crop-b .8s}@keyframes pxi-crop-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translate(1px,-1px);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(-1.7px,1.7px)}50%{transform:translate(-1.7px,1.7px);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:translate(.3px,-.3px)}}}";
  const shapes = "<path class=\"a\" d=\"M6.75 2.25V14A3.25 3.25 0 0 0 10 17.25H21.75\"/><path class=\"b\" d=\"M2.25 6.75H14A3.25 3.25 0 0 1 17.25 10V21.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="crop" {css} {shapes} {...props} />
