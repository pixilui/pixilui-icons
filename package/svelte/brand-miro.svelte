<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-miro{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-miro *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-miro .w{animation:pxi-brand-miro-w 1.1s}@keyframes pxi-brand-miro-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:skewX(11deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:skewX(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}70%{transform:skewX(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}}.pxi-brand-miro .w{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-miro path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"w\" d=\"M16.49 2H13.58L16.17 6.01L10.7 2H7.79L10.38 7.25L4.91 2H2L4.54 8.78L2 22H4.91L10.38 7.82L7.79 22H10.7L16.17 6.58L13.58 22H16.49L22 5.06Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-miro" {css} {shapes} {...props} />
