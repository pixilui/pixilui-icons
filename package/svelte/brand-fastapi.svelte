<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-fastapi{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-fastapi *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-fastapi .w{animation:pxi-brand-fastapi-w .9s}@keyframes pxi-brand-fastapi-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateX(-1.4px) skewX(8deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(1.8px) skewX(-10deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(-.4px) skewX(3deg)}80%{transform:none}}}.pxi-brand-fastapi .w{transform-box:view-box;transform-origin:12px 12px}.pxi-brand-fastapi path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-fastapi path{fill:#009688}";
  const shapes = "<path class=\"w\" d=\"M12 2.03C6.48 2.03 2 6.49 2 12C2 17.5 6.48 21.97 12 21.97S22 17.5 22 12S17.52 2.03 12 2.03M11.31 6.54H17.6L11.28 10.99H15.6L6.4 17.45L11.31 6.55\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-fastapi" {css} {shapes} {...props} />
