<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-effort-low{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-effort-low *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-low .k{animation:pxi-effort-low-k .95s}@keyframes pxi-effort-low-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.9)}40%{transform:scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:scale(1.03)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-low .h{animation:pxi-effort-low-h .95s}@keyframes pxi-effort-low-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}34%{transform:rotate(100deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{transform:rotate(-7deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-effort-low .t{animation:pxi-effort-low-t .95s}@keyframes pxi-effort-low-t{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(.4);opacity:.3}56%{transform:scale(.4);opacity:.3;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:scale(1.8);opacity:1}94%{transform:none}}}.pxi-effort-low .h{transform-box:view-box;transform-origin:12px 13px}";
  const shapes = "<path class=\"k\" d=\"M5.5 13a6.5 6.5 0 1 1 13 0a6.5 6.5 0 1 1 -13 0Z\"/><path class=\"h\" d=\"M8.45 15.05L10.61 13.8\"/><path class=\"t\" style=\"--i:0\" d=\"M2.99 18.2L3.69 17.8\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="effort-low" {css} {shapes} {...props} />
