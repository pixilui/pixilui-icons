<script module>
  /*! PixilUI Icons. The logo belongs to its owner, see LOGOS.md. */
  const css = "/* Animated icon by PixilUI. The logo belongs to its owner. */\n.pxi-brand-mistral{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-brand-mistral *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-brand-mistral .w{animation:pxi-brand-mistral-w .9s}@keyframes pxi-brand-mistral-w{0%{transform:translateY(-1.6px);animation-timing-function:steps(1)}14%{transform:translateY(-1.6px);animation-timing-function:steps(1)}28%{transform:translateY(0);animation-timing-function:steps(1)}42%{transform:translate(1px,-1.6px);animation-timing-function:steps(1)}56%{transform:translate(1px,0);animation-timing-function:steps(1)}70%{transform:translateY(-1.6px);animation-timing-function:steps(1)}84%{transform:translateY(0)}}}.pxi-brand-mistral path{fill:currentColor;stroke:none}[data-pxi-color] .pxi-brand-mistral path{fill:#FA520F}";
  const shapes = "<path class=\"w\" d=\"M16.29 4.86V7.71H13.43V10.57H10.57V7.71H7.71V4.86H4.86V16.29H2V19.14H10.57V16.29H7.71V13.43H10.57V16.29H13.43V13.43H16.29V16.29H13.43V19.14H22V16.29H19.14V4.86Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="brand-mistral" {css} {shapes} {...props} />
