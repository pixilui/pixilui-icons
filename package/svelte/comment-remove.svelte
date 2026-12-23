<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-comment-remove{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-comment-remove *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-remove .s{animation:pxi-comment-remove-s .9s}@keyframes pxi-comment-remove-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(-30deg) scale(1.35);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:rotate(90deg) scale(.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:rotate(90deg) scale(1.2)}78%{transform:rotate(90deg)}100%{transform:rotate(90deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-comment-remove .b{animation:pxi-comment-remove-b .9s}@keyframes pxi-comment-remove-b{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}44%{transform:rotate(-7deg) scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:rotate(2deg) scale(1.07)}80%{transform:none}}}.pxi-comment-remove .b{transform-box:view-box;transform-origin:4.5px 20.5px}";
  const shapes = "<g class=\"b\"><path d=\"M2.75 8A5 5 0 0 1 7.75 3L16.25 3A5 5 0 0 1 21.25 8L21.25 13.25A5 5 0 0 1 16.25 18.25L8.73 18.25A1.6 1.6 0 0 0 7.85 18.52L4.77 20.56A1.3 1.3 0 0 1 2.75 19.48Z\"/></g><path class=\"s\" d=\"M9.25 7.85L14.75 13.35M14.75 7.85L9.25 13.35\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="comment-remove" {css} {shapes} {...props} />
