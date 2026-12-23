<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-replicate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-replicate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-replicate .c{animation:pxi-brand-replicate-c .6s calc(var(--i)*110ms)}@keyframes pxi-brand-replicate-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translate(-1.8px,-1.8px);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:translate(.4px,.4px)}100%{transform:none}}}.pxi-brand-replicate path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"c\" style=\"--i:2\" d=\"M22 10.55V12.81H14.07V22H11.54V10.55Z\"/><path class=\"c\" style=\"--i:1\" d=\"M22 6.28V8.54H9.3V22H6.77V6.28Z\"/><path class=\"c\" style=\"--i:0\" d=\"M22 2V4.26H4.53V22H2V2Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-replicate" {css} {shapes} {...props} />
