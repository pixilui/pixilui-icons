<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-letter-case{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-letter-case *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-letter-case .a{animation:pxi-letter-case-a .95s}@keyframes pxi-letter-case-a{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(.7,.55)}38%{transform:scale(.7,.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.05,1.1)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-letter-case .b{animation:pxi-letter-case-b .95s}@keyframes pxi-letter-case-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:scale(1.15,1.65)}38%{transform:scale(1.15,1.65);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(.95,.88)}80%{transform:none}}}.pxi-letter-case .a{transform-box:view-box;transform-origin:7px 18.5px}.pxi-letter-case .b{transform-box:view-box;transform-origin:17.25px 18.5px}";
  const shapes = "<path class=\"a\" d=\"M1.8 18.5L6.54 6.66A0.5 0.5 0 0 1 7.46 6.66L12.2 18.5M3.57 14.08H10.43\"/><g class=\"b\"><path d=\"M13.5 14.75a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z\"/><path d=\"M21 10.75V18.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="letter-case" {css} {shapes} {...props} />
