<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-comment-image{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comment-image *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-image .h{animation:pxi-comment-image-h .95s}@keyframes pxi-comment-image-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:translateY(4px) scale(1,.1)}28%{transform:translateY(4px) scale(1,.1);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translateY(-.5px) scale(1,1.15)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-image .s{animation:pxi-comment-image-s .95s}@keyframes pxi-comment-image-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(5px) scale(.3);opacity:0}38%{transform:translateY(6px) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{opacity:1}64%{transform:translateY(-.8px) scale(1.2)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-image .b{animation:pxi-comment-image-b .95s}@keyframes pxi-comment-image-b{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.02,.94)}28%{transform:scale(1.02,.94);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:translateY(-1.2px) scale(.99,1.03);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:none}}}.pxi-comment-image .h{transform-box:view-box;transform-origin:12px 16px}.pxi-comment-image .b{transform-box:view-box;transform-origin:12px 21.5px}";
  const shapes = "<path class=\"b\" d=\"M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z\"/><path class=\"h\" d=\"M3 15.5L7.47 11.61A1.4 1.4 0 0 1 9.32 11.62L11.08 13.19A1.4 1.4 0 0 0 12.93 13.2L13.96 12.31A1.4 1.4 0 0 1 15.82 12.34L19.9 16.1\"/><path class=\"s\" d=\"M15.45 7.6a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM15.75 7.6L15.76 7.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="comment-image" {css} {shapes} {...props} />
