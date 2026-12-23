<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-suggest{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-suggest *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-suggest .k{animation:pxi-twinkle .55s calc(var(--i)*120ms + 60ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-suggest .g{animation:pxi-suggest-rock .6s}@keyframes pxi-suggest-rock{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}30%{transform:rotate(-12deg)}62%{transform:rotate(6deg)}}@keyframes pxi-twinkle{0%{transform:scale(0) rotate(-90deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:scale(1.15) rotate(8deg);animation-timing-function:ease-in-out}}}.pxi-suggest .g{transform-origin:50% 100%}";
  const shapes = "<g class=\"g\"><path d=\"M9 17.25C9 16.1 8.4 15.3 7.6 14.6A7 7 0 1 1 16.4 14.6C15.6 15.3 15 16.1 15 17.25ZM9.5 20.75H14.5\"/><g class=\"k\" style=\"--i:0\"><path d=\"M12 5.8Q12.82 8.38 15.4 9.2Q12.82 10.02 12 12.6Q11.18 10.02 8.6 9.2Q11.18 8.38 12 5.8Z\"/></g></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="suggest" {css} {shapes} {...props} />
