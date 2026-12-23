<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-improve{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-improve *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-improve .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 100ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-improve .p{animation:pxi-improve-w .6s ease-in-out}@keyframes pxi-improve-w{25%{transform:translate(-1.6px,1.6px) rotate(-6deg)}50%{transform:translate(.8px,-.8px)}75%{transform:translate(-.6px,.6px)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}";
  const shapes = "<g class=\"p\"><path d=\"M16.24 3.51A2.1 2.1 0 0 1 19.21 3.51L20.49 4.79A2.1 2.1 0 0 1 20.49 7.76L10.58 17.66A0.8 0.8 0 0 1 10.26 17.86L5.7 19.31A0.8 0.8 0 0 1 4.69 18.3L6.14 13.74A0.8 0.8 0 0 1 6.34 13.42ZM14.55 5.21L18.79 9.45\"/></g><g class=\"k\" style=\"--i:0\"><path d=\"M5.5 2.5Q6.28 4.97 8.75 5.75Q6.28 6.53 5.5 9Q4.72 6.53 2.25 5.75Q4.72 4.97 5.5 2.5Z\"/></g><g class=\"k\" style=\"--i:1\"><path d=\"M19 15.75Q19.6 17.65 21.5 18.25Q19.6 18.85 19 20.75Q18.4 18.85 16.5 18.25Q18.4 17.65 19 15.75Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="improve" {css} {shapes} {...props} />
