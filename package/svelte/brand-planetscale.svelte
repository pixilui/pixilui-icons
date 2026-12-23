<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-planetscale{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-planetscale *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-planetscale .w{animation:pxi-brand-planetscale-w 1.1s}@keyframes pxi-brand-planetscale-w{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(-12deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(10deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:rotate(-2deg)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-planetscale .s{animation:pxi-brand-planetscale-s 1.1s}@keyframes pxi-brand-planetscale-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translate(1.4px,1.4px)}38%{transform:translate(1.4px,1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}56%{transform:translate(-.4px,-.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:none}}}.pxi-brand-planetscale .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-planetscale path{fill:currentColor;stroke:none}";
  const shapes = "<g class=\"w\"><path class=\"a\" d=\"M2 12C2 6.48 6.48 2 12 2C16.06 2 19.56 4.42 21.12 7.9L7.9 21.12A10 10 0 0 1 6.29 20.21L14.49 12H12L4.93 19.07A9.97 9.97 0 0 1 2 12\"/><path class=\"s\" d=\"M12 22L22 12C22 17.52 17.52 22 12 22\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-planetscale" {css} {shapes} {...props} />
