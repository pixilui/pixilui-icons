<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-volume-down{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-volume-down *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-down .k{animation:pxi-volume-down-k .9s}@keyframes pxi-volume-down-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:scale(1.04)}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-volume-down .s{animation:pxi-volume-down-s .9s}@keyframes pxi-volume-down-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(1px) scale(1.25,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateX(-3px) scale(.3,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateX(.4px) scale(1.15,1)}84%{transform:none}}}.pxi-volume-down .k{transform-box:view-box;transform-origin:2.25px 12px}";
  const shapes = "<path class=\"k\" d=\"M2.25 10.4A1.9 1.9 0 0 1 4.15 8.5L5.83 8.5A1.2 1.2 0 0 0 6.58 8.24L10.06 5.45A1.5 1.5 0 0 1 12.5 6.62L12.5 17.38A1.5 1.5 0 0 1 10.06 18.55L6.58 15.76A1.2 1.2 0 0 0 5.83 15.5L4.15 15.5A1.9 1.9 0 0 1 2.25 13.6Z\"/><path class=\"s\" d=\"M15.85 12L21.65 12\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="volume-down" {css} {shapes} {...props} />
