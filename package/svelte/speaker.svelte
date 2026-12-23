<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-speaker{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-speaker *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-speaker .c{animation:pxi-speaker-c .85s}@keyframes pxi-speaker-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}10%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.18)}42%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.14)}80%{transform:scale(.98)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-speaker .b{animation:pxi-speaker-b .85s}@keyframes pxi-speaker-b{0%,10%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:scale(1.04,.98)}42%{transform:scale(.99,1.01);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:scale(1.03,.98)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-speaker .d{animation:pxi-speaker-d .85s}@keyframes pxi-speaker-d{0%,8%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:scale(2)}38%{transform:scale(1);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(2)}74%{transform:none}}}.pxi-speaker .b{transform-box:view-box;transform-origin:12px 21.75px}";
  const shapes = "<path class=\"b\" d=\"M4.75 6.5A4.25 4.25 0 0 1 9 2.25L15 2.25A4.25 4.25 0 0 1 19.25 6.5L19.25 17.5A4.25 4.25 0 0 1 15 21.75L9 21.75A4.25 4.25 0 0 1 4.75 17.5Z\"/><path class=\"c\" d=\"M8.25 14.75a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 1 1 -7.5 0Z\"/><path class=\"d\" d=\"M11.7 6.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 6.75L12.01 6.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="speaker" {css} {shapes} {...props} />
