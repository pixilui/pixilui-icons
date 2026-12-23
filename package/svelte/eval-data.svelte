<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-eval-data{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-eval-data *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eval-data .g{animation:pxi-eval-data-tip .65s}@keyframes pxi-eval-data-tip{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-14deg)}65%{transform:rotate(8deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-eval-data .w{animation:pxi-eval-data-w .65s .05s}@keyframes pxi-eval-data-w{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(16deg) translateY(.6px)}65%{transform:rotate(-8deg)}}:is([data-working],[aria-busy=true]) .pxi-eval-data .w{animation:pxi-eval-data-slosh 1.4s ease-in-out infinite}@keyframes pxi-eval-data-slosh{25%{transform:rotate(9deg) translateX(.6px)}75%{transform:rotate(-9deg) translateX(-.6px)}}}.pxi-eval-data .g{transform-origin:50% 100%}[data-pxi-paused] .pxi-eval-data *{animation-play-state:paused!important}";
  const shapes = "<g class=\"g\"><path d=\"M9.5 2.5L9.5 8.54A2 2 0 0 1 9.3 9.42L5.79 16.61A3.4 3.4 0 0 0 8.84 21.5L15.16 21.5A3.4 3.4 0 0 0 18.21 16.61L14.7 9.42A2 2 0 0 1 14.5 8.54L14.5 2.5M7.75 2.5H16.25\"/><path class=\"w\" d=\"M6.6 15.25C8.6 14 10.4 14.4 12 15.25C13.6 16.1 15.4 16.5 17.4 15.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="eval-data" {css} {shapes} {...props} />
