<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-down-left{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-down-left *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-down-left .a{animation:pxi-arrow-down-left-a .75s}@keyframes pxi-arrow-down-left-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(1.28px,-1.28px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translate(-6.4px,6.4px);opacity:0}43%{transform:translate(6.4px,-6.4px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{opacity:1}70%{transform:translate(-0.88px,0.88px)}88%{transform:translate(0.12px,-0.12px)}}}";
  const shapes = "<path class=\"a\" d=\"M18.25 5.75L6 18M15.25 18.25L6.95 18.25A1.2 1.2 0 0 1 5.75 17.05L5.75 8.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-down-left" {css} {shapes} {...props} />
