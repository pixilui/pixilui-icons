<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-dislike{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dislike *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dislike .g{animation:pxi-dislike-tip .55s}@keyframes pxi-dislike-tip{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(1.5px) rotate(-14deg)}65%{transform:rotate(3deg)}}[aria-pressed=true] .pxi-dislike .p{animation:pxi-dislike-pop .5s cubic-bezier(.23,1,.32,1)}@keyframes pxi-dislike-pop{0%{transform:scale(.7)}45%{transform:scale(1.16) rotate(10deg)}}}.pxi-dislike .g{transform-origin:85% 10%}";
  const shapes = "<g class=\"p\"><path class=\"g\" d=\"M21.25 11.75A1.75 1.75 0 0 1 19.5 13.5L18.75 13.5A1.75 1.75 0 0 1 17 11.75L17 5A1.75 1.75 0 0 1 18.75 3.25L19.5 3.25A1.75 1.75 0 0 1 21.25 5ZM14 12.78A1.6 1.6 0 0 1 13.94 13.22L12.04 19.86A1.6 1.6 0 0 1 10.06 20.95L9.52 20.8A1.9 1.9 0 0 1 8.2 18.55L8.9 15.46A0.7 0.7 0 0 0 8.22 14.6L5.28 14.6A2.5 2.5 0 0 1 2.82 11.67L3.83 5.89A3.2 3.2 0 0 1 6.99 3.25L12.25 3.25A1.75 1.75 0 0 1 14 5Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="dislike" {css} {shapes} {...props} />
