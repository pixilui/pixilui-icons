<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-chef-hat{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-chef-hat *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chef-hat .h{animation:pxi-chef-hat-h .95s}@keyframes pxi-chef-hat-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(.94,.55)}30%{transform:scale(.94,.55);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.1,1.12)}68%{transform:scale(.98,.97)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chef-hat .b{animation:pxi-chef-hat-b .95s}@keyframes pxi-chef-hat-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:scale(1.06,.9)}30%{transform:scale(1.06,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:scale(.98,1.04)}72%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-chef-hat .l{animation:pxi-chef-hat-l .95s}@keyframes pxi-chef-hat-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:translateY(2.4px) scale(1,.4)}30%{transform:translateY(2.4px) scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-1px) scale(1,1.8)}74%{transform:none}}}.pxi-chef-hat .h{transform-box:view-box;transform-origin:12px 17px}.pxi-chef-hat .b{transform-box:view-box;transform-origin:12px 21.25px}";
  const shapes = "<path class=\"h\" d=\"M6.5 17V13.4A4.6 4.6 0 0 1 6.6 4.5A6 6 0 0 1 17.4 4.5A4.6 4.6 0 0 1 17.5 13.4V17\"/><path class=\"b\" d=\"M6.5 18.25A1.25 1.25 0 0 1 7.75 17L16.25 17A1.25 1.25 0 0 1 17.5 18.25L17.5 20A1.25 1.25 0 0 1 16.25 21.25L7.75 21.25A1.25 1.25 0 0 1 6.5 20Z\"/><path class=\"l\" d=\"M10 13V14.25M14 13V14.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="chef-hat" {css} {shapes} {...props} />
