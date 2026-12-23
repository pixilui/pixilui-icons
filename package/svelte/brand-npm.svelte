<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-npm{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-npm *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-npm .w{animation:pxi-brand-npm-w .95s}@keyframes pxi-brand-npm-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:rotate(-9deg)}34%{transform:rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:rotate(0deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}61%{transform:rotate(-3deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}72%{transform:rotate(0deg)}100%{transform:rotate(0deg)}}}.pxi-brand-npm .w{transform-box:view-box;transform-origin:2px 22px}.pxi-brand-npm path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-npm path{fill:#CB3837}";
  const shapes = "<path class=\"w\" d=\"M3.47 2C2.66 2 2 2.66 2 3.47V20.53C2 21.34 2.66 22 3.47 22H20.53C21.35 22 22 21.34 22 20.53V3.47C22 2.66 21.34 2 20.53 2ZM6.28 6.44L17.81 6.45L17.8 17.98H14.91L14.92 9.33H12.04L12.03 17.98H6.26Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-npm" {css} {shapes} {...props} />
