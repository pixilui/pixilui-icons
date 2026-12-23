<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-comment-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comment-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-add .b{animation:pxi-comment-add-b .8s}@keyframes pxi-comment-add-b{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{transform:scale(.72)}26%{transform:scale(.72);animation-timing-function:cubic-bezier(.23,1,.32,1)}50%{transform:scale(1.06)}70%{transform:scale(.99)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-add .s{animation:pxi-comment-add-s .8s}@keyframes pxi-comment-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:rotate(-90deg) scale(0)}38%{transform:rotate(-90deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}64%{transform:rotate(8deg) scale(1.18)}84%{transform:rotate(-1deg) scale(.98)}}}.pxi-comment-add .b{transform-box:view-box;transform-origin:4.5px 20.5px}";
  const shapes = "<g class=\"b\"><path d=\"M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z\"/></g><path class=\"s\" d=\"M12 7.35L12 13.85M8.75 10.6L15.25 10.6\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="comment-add" {css} {shapes} {...props} />
