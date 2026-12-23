<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-heart{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-heart *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-heart .h{animation:pxi-ai-heart-h .9s}@keyframes pxi-ai-heart-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}11%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:scale(.86);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(1.08)}72%{transform:scale(.99)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-heart .s{animation:pxi-ai-heart-s .9s}@keyframes pxi-ai-heart-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}11%{transform:scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:rotate(45deg) scale(1.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:rotate(45deg) scale(.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(90deg) scale(1.35)}78%{transform:rotate(90deg) scale(.96)}100%{transform:rotate(90deg)}}}.pxi-ai-heart .h{transform-box:view-box;transform-origin:12px 13px}";
  const shapes = "<path class=\"h\" d=\"M12 20.08C10.5 20.08 2.6 14.82 2.6 9.56C2.6 6.36 4.86 4.29 7.3 4.29C9.37 4.29 11.06 5.42 12 7.3C12.94 5.42 14.63 4.29 16.7 4.29C19.14 4.29 21.4 6.36 21.4 9.56C21.4 14.82 13.5 20.08 12 20.08Z\"/><path class=\"s\" d=\"M12 7.7Q12.89 10.51 15.7 11.4Q12.89 12.29 12 15.1Q11.11 12.29 8.3 11.4Q11.11 10.51 12 7.7Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-heart" {css} {shapes} {...props} />
