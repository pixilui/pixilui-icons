<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-filter{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-filter *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-filter .f{animation:pxi-ai-filter-f .9s}@keyframes pxi-ai-filter-f{0%{animation-timing-function:ease-in-out}12%{transform:rotate(-14deg);animation-timing-function:ease-in-out}26%{transform:rotate(14deg);animation-timing-function:ease-in-out}40%{transform:rotate(-7deg);animation-timing-function:ease-in-out}52%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-filter .s{animation:pxi-ai-filter-s .9s}@keyframes pxi-ai-filter-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateY(6px) scale(0)}40%{transform:translate(-6px,-5px) rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translate(-4.6px,1px) rotate(-40deg) scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:translateY(-1.2px) rotate(6deg) scale(1.2)}92%{transform:scale(.98)}}}.pxi-ai-filter .f{transform-box:view-box;transform-origin:12px 4px}";
  const shapes = "<g class=\"f\"><path d=\"M4.5 3.5H19.5A1.5 1.5 0 0 1 20.7 5.9L15 13.25V13.5M9 13.25L3.3 5.9A1.5 1.5 0 0 1 4.5 3.5M9 13.25V19.5L11 18.5\"/></g><path class=\"s\" d=\"M18 14.6Q18.86 17.34 21.6 18.2Q18.86 19.06 18 21.8Q17.14 19.06 14.4 18.2Q17.14 17.34 18 14.6Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-filter" {css} {shapes} {...props} />
