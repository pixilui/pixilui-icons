<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-neon{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-neon *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-neon .w{animation:pxi-brand-neon-w 1.1s}@keyframes pxi-brand-neon-w{0%{animation-timing-function:steps(1)}8%{opacity:.15;animation-timing-function:steps(1)}16%{opacity:1;animation-timing-function:steps(1)}22%{opacity:.15;animation-timing-function:steps(1)}34%{opacity:1;animation-timing-function:steps(1)}38%{transform:scale(1);opacity:.3;animation-timing-function:steps(1)}46%{transform:scale(1);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.06);opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:scale(1);opacity:1}}}.pxi-brand-neon .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-neon path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-neon path{fill:#34D59A}";
  const shapes = "<path class=\"w\" d=\"M22 2V22L14.2 15.3V22H2V2ZM4.45 19.57H11.74V9.97L19.55 16.81V4.43L4.45 4.43Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-neon" {css} {shapes} {...props} />
