<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-security{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-security *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-security .h{animation:pxi-ai-security-h .8s}@keyframes pxi-ai-security-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2px) scale(.97,1.03);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(1px) scale(1.05,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}68%{transform:translateY(-.4px) scale(.99,1.01)}86%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-security .s{animation:pxi-ai-security-s .8s}@keyframes pxi-ai-security-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{transform:translateY(-2px) rotate(-45deg) scale(.6);animation-timing-function:cubic-bezier(.55,0,1,.45)}48%{transform:translateY(1px) rotate(-45deg) scale(.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:rotate(90deg) scale(1.22)}88%{transform:rotate(90deg) scale(.97)}100%{transform:rotate(90deg)}}}.pxi-ai-security .h{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<g class=\"h\"><path d=\"M12 2.4C12.35 2.4 12.7 2.47 13 2.6L18.4 4.75A2.25 2.25 0 0 1 19.8 6.85V11.5C19.8 16.3 16.9 19.5 13 21.3A2.3 2.3 0 0 1 11 21.3C7.1 19.5 4.2 16.3 4.2 11.5V6.85A2.25 2.25 0 0 1 5.6 4.75L11 2.6C11.3 2.47 11.65 2.4 12 2.4Z\"/></g><path class=\"s\" d=\"M12 7.45Q13.03 10.72 16.3 11.75Q13.03 12.78 12 16.05Q10.97 12.78 7.7 11.75Q10.97 10.72 12 7.45Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-security" {css} {shapes} {...props} />
