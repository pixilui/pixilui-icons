<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-anthropic{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-anthropic *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-anthropic .s{animation:pxi-brand-anthropic-s .95s}@keyframes pxi-brand-anthropic-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(2px) rotate(7deg)}34%{transform:translateX(2px) rotate(7deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-anthropic .a{animation:pxi-brand-anthropic-a .95s}@keyframes pxi-brand-anthropic-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translateX(-1.4px)}34%{transform:translateX(-1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}50%{transform:translateX(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:none}}}.pxi-brand-anthropic .s{transform-box:view-box;transform-origin:22px 19px}.pxi-brand-anthropic path{fill:currentColor;stroke:none}";
  const shapes = "<path class=\"s\" d=\"M16.42 4.95H13.36L18.94 19.05H22Z\"/><path class=\"a\" d=\"M7.58 4.95L2 19.05H5.12L6.26 16.09H12.1L13.24 19.05H16.36L10.78 4.95ZM7.27 13.47L9.18 8.52L11.09 13.47Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-anthropic" {css} {shapes} {...props} />
