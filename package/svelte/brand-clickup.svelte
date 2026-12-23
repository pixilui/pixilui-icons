<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-clickup{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-clickup *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-clickup .u{animation:pxi-brand-clickup-u .95s}@keyframes pxi-brand-clickup-u{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(2px)}30%{transform:translateY(2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}64%{transform:translateY(.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-clickup .s{animation:pxi-brand-clickup-s .95s}@keyframes pxi-brand-clickup-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(.8px) scale(1.05,.86)}30%{transform:translateY(.8px) scale(1.05,.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.97,1.1)}82%{transform:none}}}.pxi-brand-clickup .s{transform-box:view-box;transform-origin:12px 22px}.pxi-brand-clickup path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-clickup path{fill:#7B68EE}";
  const shapes = "<path class=\"s\" d=\"M3.67 17.37L6.74 15.01C8.38 17.14 10.11 18.13 12.04 18.13C13.97 18.13 15.65 17.15 17.21 15.04L20.33 17.34C18.08 20.39 15.28 22 12.04 22C8.82 22 5.99 20.4 3.67 17.37\"/><path class=\"u\" d=\"M12.03 7.13L6.56 11.84L4.03 8.91L12.05 2L20 8.91L17.46 11.84Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-clickup" {css} {shapes} {...props} />
