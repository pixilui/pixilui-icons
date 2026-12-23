<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-cursor{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-cursor *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-cursor .c{animation:pxi-ai-cursor-c .95s}@keyframes pxi-ai-cursor-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translate(-1.4px,1.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translate(7.5px,-4.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translate(7px,-4px) scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translate(7.5px,-4.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}86%{transform:translateX(-.3px)}96%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-cursor .s{animation:pxi-ai-cursor-s .95s}@keyframes pxi-ai-cursor-s{0%,38%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:rotate(20deg) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:rotate(90deg) scale(1.16)}88%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}}.pxi-ai-cursor .s{transform-box:view-box;transform-origin:18px 6px}";
  const shapes = "<path class=\"c\" d=\"M4.72 11.66A2 2 0 0 1 7.24 9.01L12.85 11.02A1.11 1.11 0 0 1 12.9 13.1L10.67 14.01A1.2 1.2 0 0 0 10.01 14.67L9.1 16.9A1.2 1.2 0 0 1 6.89 16.91Z\"/><path class=\"s\" d=\"M18 2.4Q18.72 5.28 21.6 6Q18.72 6.72 18 9.6Q17.28 6.72 14.4 6Q17.28 5.28 18 2.4Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-cursor" {css} {shapes} {...props} />
