<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-music{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-music *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-music .n{animation:pxi-ai-music-n .9s}@keyframes pxi-ai-music-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(1.2px) scale(1.06,.88);animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:translateY(-3.4px) rotate(-9deg) scale(.97,1.05);animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateY(.8px) rotate(0deg) scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateY(-1.8px) rotate(6deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}76%{transform:translateY(.3px) scale(1.02,.97);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-music .s{animation:pxi-ai-music-s .9s}@keyframes pxi-ai-music-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(2px) scale(.5);animation-timing-function:cubic-bezier(.23,1,.32,1)}38%{transform:translateY(-1.4px) rotate(90deg) scale(1.15);animation-timing-function:cubic-bezier(.55,0,1,.45)}52%{transform:translateY(1px) rotate(90deg) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:rotate(180deg) scale(1.12)}100%{transform:rotate(180deg)}}}.pxi-ai-music .n{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<g class=\"n\"><path d=\"M8.75 18.25V6.6A1.75 1.75 0 0 1 10.1 4.9L12.5 4.35\"/><path d=\"M19.5 11.5V15.75\"/><path d=\"M3.25 18.25a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/><path d=\"M14 15.75a2.75 2.75 0 1 1 5.5 0a2.75 2.75 0 1 1 -5.5 0Z\"/></g><path class=\"s\" d=\"M18.4 1.5Q19.34 4.46 22.3 5.4Q19.34 6.34 18.4 9.3Q17.46 6.34 14.5 5.4Q17.46 4.46 18.4 1.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-music" {css} {shapes} {...props} />
