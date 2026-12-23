<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-image-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-image-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-remove .s{animation:pxi-image-remove-s .9s}@keyframes pxi-image-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-30deg) scale(1.35);animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{transform:rotate(90deg) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(90deg) scale(1.2)}78%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-remove .f{animation:pxi-image-remove-f .9s}@keyframes pxi-image-remove-f{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:scale(.84);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.04)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-image-remove .h{animation:pxi-image-remove-h .9s}@keyframes pxi-image-remove-h{0%,28%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translateY(3px) scale(1,.4);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:translateY(0) scale(1,1.15)}82%{transform:none}}}.pxi-image-remove .f{transform-box:view-box;transform-origin:3px 21px}.pxi-image-remove .h{transform-box:view-box;transform-origin:12px 21px}";
  const shapes = "<path class=\"f\" d=\"M12 3H8A5 5 0 0 0 3 8V16A5 5 0 0 0 8 21H16A5 5 0 0 0 21 16V12\"/><path class=\"h\" d=\"M3.75 18.25L8.27 13.73A1.6 1.6 0 0 1 10.53 13.73L17.8 21\"/><path class=\"s\" d=\"M15.4 3.4L20.6 8.6M20.6 3.4L15.4 8.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="image-remove" {css} {shapes} {...props} />
