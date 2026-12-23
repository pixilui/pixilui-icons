<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-minus-square{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-minus-square *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus-square .r{animation:pxi-minus-square-r .9s}@keyframes pxi-minus-square-r{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(1.1,.3)}30%{transform:scale(1.1,.3);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(.93,1.12)}68%{transform:scale(1.02,.97)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-minus-square .s{animation:pxi-minus-square-s .9s}@keyframes pxi-minus-square-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:scale(1.9,1)}30%{transform:scale(1.9,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.7,1)}72%{transform:scale(1.06,1)}88%{transform:none}}}";
  const shapes = "<path class=\"r\" d=\"M3 8A5 5 0 0 1 8 3L16 3A5 5 0 0 1 21 8L21 16A5 5 0 0 1 16 21L8 21A5 5 0 0 1 3 16Z\"/><path class=\"s\" d=\"M8.1 12H15.9\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="minus-square" {css} {shapes} {...props} />
