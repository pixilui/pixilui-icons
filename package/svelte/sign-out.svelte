<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sign-out{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sign-out *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sign-out .a{animation:pxi-sign-out-fly .55s}@keyframes pxi-sign-out-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(6px,0px);opacity:0}31%{transform:translate(-5.1px,0px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sign-out .d{animation:pxi-sign-out-d .6s}@keyframes pxi-sign-out-d{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:scaleX(.55)}65%{transform:scaleX(1.06)}}}.pxi-sign-out .d{transform-origin:0 50%}";
  const shapes = "<path d=\"M15.5 7.25L15.5 6.75A4 4 0 0 0 11.5 2.75L7 2.75A4 4 0 0 0 3 6.75L3 17.25A4 4 0 0 0 7 21.25L11.5 21.25A4 4 0 0 0 15.5 17.25L15.5 16.75\"/><path class=\"d\" d=\"M3.9 3.9L8.26 6.47A1.5 1.5 0 0 1 9 7.76L9 17A1.5 1.5 0 0 1 8.07 18.38L3.9 20.1\"/><g class=\"a\"><path d=\"M13 12L21 12M18 8.75L20.61 11.36A0.9 0.9 0 0 1 20.61 12.64L18 15.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sign-out" {css} {shapes} {...props} />
