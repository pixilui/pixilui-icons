<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-bias{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-bias *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-bias .b{animation:pxi-ai-bias-b 1.25s}@keyframes pxi-ai-bias-b{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:rotate(31deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:rotate(4deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}72%{transform:rotate(9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(-2deg)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-bias .t{animation:pxi-ai-bias-t 1.25s}@keyframes pxi-ai-bias-t{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.04,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:none}100%{transform:none}}}.pxi-ai-bias .b{transform-box:view-box;transform-origin:12px 13px}.pxi-ai-bias .t{transform-box:view-box;transform-origin:12px 21.25px}";
  const shapes = "<g class=\"b\"><path d=\"M2.5 15.6L21.5 10.4\"/><path d=\"M2.9 10.4a3.1 3.1 0 1 1 6.2 0a3.1 3.1 0 1 1 -6.2 0Z\"/><path d=\"M16.7 8.2a1.9 1.9 0 1 1 3.8 0a1.9 1.9 0 1 1 -3.8 0Z\"/></g><path class=\"t\" d=\"M11.04 15.44A1.1 1.1 0 0 1 12.96 15.44L15.32 19.61A1.1 1.1 0 0 1 14.36 21.25L9.64 21.25A1.1 1.1 0 0 1 8.68 19.61Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-bias" {css} {shapes} {...props} />
