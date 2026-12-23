<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-down-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-down-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-down-right .a{animation:pxi-arrow-down-right-a .8s}@keyframes pxi-arrow-down-right-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translate(-2.6px,-2.6px) scale(.92);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translate(8px,8px);opacity:0}41%{transform:translate(-9px,-9px) scale(.6);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{opacity:1}68%{transform:translate(1.8px,1.8px) scale(1.05)}86%{transform:translate(-0.3px,-0.3px)}}}";
  const shapes = "<path class=\"a\" d=\"M5.75 5.75L18 18M8.75 18.25L17.05 18.25A1.2 1.2 0 0 0 18.25 17.05L18.25 8.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-down-right" {css} {shapes} {...props} />
