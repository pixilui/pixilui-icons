<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-magic-wand{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-magic-wand *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magic-wand .w{animation:pxi-magic-wand-w 1s}@keyframes pxi-magic-wand-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:rotate(-40deg)}26%{transform:rotate(-40deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:rotate(18deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:rotate(-6deg)}74%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-magic-wand .s{animation:pxi-magic-wand-s .72s calc(var(--i)*70ms)}@keyframes pxi-magic-wand-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(0)}36%{transform:translate(-3px,-3px) rotate(-200deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:rotate(14deg) scale(1.15)}86%{transform:scale(.95)}100%{transform:rotate(0deg) scale(1)}}}.pxi-magic-wand .w{transform-box:view-box;transform-origin:4.2px 18.8px}";
  const shapes = "<g class=\"w\"><path d=\"M3.81 18.34A1.2 1.2 0 0 1 3.81 16.64L14.84 5.61A1.2 1.2 0 0 1 16.54 5.61L17.39 6.46A1.2 1.2 0 0 1 17.39 8.16L6.36 19.19A1.2 1.2 0 0 1 4.66 19.19Z\"/><path d=\"M12.7 7.9L15.1 10.3\"/></g><path class=\"s\" style=\"--i:0\" d=\"M18.75 13Q19.3 15.2 21.5 15.75Q19.3 16.3 18.75 18.5Q18.2 16.3 16 15.75Q18.2 15.2 18.75 13Z\"/><path class=\"s\" style=\"--i:1\" d=\"M6 3Q6.5 5 8.5 5.5Q6.5 6 6 8Q5.5 6 3.5 5.5Q5.5 5 6 3Z\"/><path class=\"s\" style=\"--i:2\" d=\"M20.2 20.5a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM20.5 20.5L20.51 20.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="magic-wand" {css} {shapes} {...props} />
