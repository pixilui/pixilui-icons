<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-framer{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-framer *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-framer .c{animation:pxi-brand-framer-c .64s calc(var(--i)*110ms)}@keyframes pxi-brand-framer-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-1.8px);animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}100%{transform:none}}}.pxi-brand-framer path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-framer path{fill:#0055FF}";
  const shapes = "<path class=\"c\" style=\"--i:2\" d=\"M5.33 2H18.67V8.67H12Z\"/><path class=\"c\" style=\"--i:1\" d=\"M5.33 8.67H12L18.67 15.33H5.33Z\"/><path class=\"c\" style=\"--i:0\" d=\"M5.33 15.33H12V22Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-framer" {css} {shapes} {...props} />
