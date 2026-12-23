<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-link{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-link *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-link .a{animation:pxi-link-a .6s}@keyframes pxi-link-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translate(calc(var(--s)*-1.8px),calc(var(--s)*1.8px))}55%{transform:translate(calc(var(--s)*.6px),calc(var(--s)*-.6px));animation-timing-function:cubic-bezier(.34,1.56,.64,1)}}}";
  const shapes = "<path class=\"a\" style=\"--s:1\" d=\"M7.05 10.23L5.11 12.18A4.75 4.75 0 0 0 11.82 18.89L13.77 16.95M9.7 14.3L14.3 9.7\"/><path class=\"a\" style=\"--s:-1\" d=\"M10.23 7.05L12.18 5.11A4.75 4.75 0 0 1 18.89 11.82L16.95 13.77\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="link" {css} {shapes} {...props} />
