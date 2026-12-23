<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-like{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-like *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-like .g{animation:pxi-like-tip .55s}@keyframes pxi-like-tip{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}40%{transform:translateY(-1.5px) rotate(-14deg)}70%{transform:rotate(3deg)}}[aria-pressed=true] .pxi-like .p{animation:pxi-like-pop .5s cubic-bezier(.23,1,.32,1)}@keyframes pxi-like-pop{0%{transform:scale(.7)}45%{transform:scale(1.16) rotate(-10deg)}}}.pxi-like .g{transform-origin:15% 90%}";
  const shapes = "<g class=\"p\"><path class=\"g\" d=\"M2.75 12.25A1.75 1.75 0 0 1 4.5 10.5L5.25 10.5A1.75 1.75 0 0 1 7 12.25L7 19A1.75 1.75 0 0 1 5.25 20.75L4.5 20.75A1.75 1.75 0 0 1 2.75 19ZM10 11.22A1.6 1.6 0 0 1 10.06 10.78L11.96 4.14A1.6 1.6 0 0 1 13.94 3.05L14.48 3.2A1.9 1.9 0 0 1 15.8 5.45L15.1 8.54A0.7 0.7 0 0 0 15.78 9.4L18.72 9.4A2.5 2.5 0 0 1 21.18 12.33L20.17 18.11A3.2 3.2 0 0 1 17.01 20.75L11.75 20.75A1.75 1.75 0 0 1 10 19Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="like" {css} {shapes} {...props} />
