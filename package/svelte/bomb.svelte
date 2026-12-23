<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bomb{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bomb *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bomb .b{animation:pxi-bomb-b 1.05s}@keyframes pxi-bomb-b{0%{animation-timing-function:ease-in-out}10%{transform:rotate(-5deg);animation-timing-function:ease-in-out}18%{transform:rotate(5deg) scale(1.03);animation-timing-function:ease-in-out}26%{transform:rotate(-7deg) scale(1.05);animation-timing-function:ease-in-out}34%{transform:rotate(7deg) scale(1.08);animation-timing-function:ease-in-out}42%{transform:rotate(-8deg) scale(1.1);animation-timing-function:ease-in-out}50%{transform:rotate(7deg) scale(1.12);animation-timing-function:ease-in-out}58%{transform:scale(1.12);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:scale(.92)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bomb .s{animation:pxi-bomb-s 1.05s}@keyframes pxi-bomb-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}9%{transform:scale(1.6)}18%{transform:scale(.5)}27%{transform:scale(1.7)}36%{transform:scale(.5)}45%{transform:scale(1.8)}54%{transform:scale(.6)}66%{transform:scale(1.5)}84%{transform:none}}}.pxi-bomb .b{transform-box:view-box;transform-origin:10.25px 21px}.pxi-bomb .s{transform-box:view-box;transform-origin:21px 3.5px}";
  const shapes = "<g class=\"b\"><path d=\"M3 14a7.25 7.25 0 1 1 14.5 0a7.25 7.25 0 1 1 -14.5 0Z\"/><path d=\"M14.4 8L16 6.4L17.6 8L16.1 9.6\"/><path d=\"M6.5 14A3.75 3.75 0 0 1 10.25 10.25\"/><path d=\"M17.25 6.75C17.75 5.5 18.4 5 19.5 5\"/></g><path class=\"s\" d=\"M20.5 2.25V2.26M22 5H22.01M21.5 3.5L22 3\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bomb" {css} {shapes} {...props} />
