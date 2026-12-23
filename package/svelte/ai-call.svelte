<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-call{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-call *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-call .p{animation:pxi-ai-call-p .9s}@keyframes pxi-ai-call-p{0%{animation-timing-function:ease-in-out}7%{transform:rotate(-15deg);animation-timing-function:ease-in-out}15%{transform:rotate(15deg);animation-timing-function:ease-in-out}23%{transform:rotate(-13deg);animation-timing-function:ease-in-out}31%{transform:rotate(11deg);animation-timing-function:ease-in-out}40%{transform:rotate(-5deg);animation-timing-function:ease-in-out}50%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-.8px) rotate(-8deg)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-call .s{animation:pxi-ai-call-s .9s}@keyframes pxi-ai-call-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translate(-5px,2.5px) scale(0)}48%{transform:translate(-5px,2.5px) rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(.6px,-.6px) rotate(8deg) scale(1.25)}90%{transform:scale(.97)}}}.pxi-ai-call .p{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<path class=\"p\" d=\"M5.25 3.25H7.4A1.75 1.75 0 0 1 9.06 4.45L10 7.3A1.75 1.75 0 0 1 9.55 9.1L8.1 10.5A13 13 0 0 0 13.5 15.9L14.9 14.45A1.75 1.75 0 0 1 16.7 14L19.55 14.94A1.75 1.75 0 0 1 20.75 16.6V18.75A2 2 0 0 1 18.75 20.75A15.5 15.5 0 0 1 3.25 5.25A2 2 0 0 1 5.25 3.25Z\"/><path class=\"s\" d=\"M17.5 2.5Q18.46 5.54 21.5 6.5Q18.46 7.46 17.5 10.5Q16.54 7.46 13.5 6.5Q16.54 5.54 17.5 2.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-call" {css} {shapes} {...props} />
