<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-up-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-up-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-up-right .a{animation:pxi-arrow-up-right-a .75s}@keyframes pxi-arrow-up-right-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-1.28px,1.28px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(6.4px,-6.4px);opacity:0}43%{transform:translate(-6.4px,6.4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(0.88px,-0.88px)}88%{transform:translate(-0.12px,0.12px)}}}";
  const shapes = "<path class=\"a\" d=\"M5.75 18.25L18 6M8.75 5.75L17.05 5.75A1.2 1.2 0 0 1 18.25 6.95L18.25 15.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-up-right" {css} {shapes} {...props} />
