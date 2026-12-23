<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-rerank{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-rerank *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rerank .z{animation:pxi-rerank-z 1s}@keyframes pxi-rerank-z{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateX(1.4px);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translate(3.5px,-14px) scale(1.5,1)}56%{transform:translate(3.5px,-14px) scale(1.5,1);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}60%{transform:translate(9px,-14px);opacity:0}61%,64%{transform:translate(-4px,0);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{opacity:1}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rerank .x{animation:pxi-rerank-x 1s}@keyframes pxi-rerank-x{0%,14%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateY(7px)}60%{transform:translateY(7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rerank .y{animation:pxi-rerank-y 1s}@keyframes pxi-rerank-y{0%,18%{transform:none;animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translateY(7px)}62%{transform:translateY(7px);animation-timing-function:cubic-bezier(.45,0,.2,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-rerank .a{animation:pxi-rerank-a 1s}@keyframes pxi-rerank-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}42%{transform:translateY(-2.4px) scale(1,1.06)}56%{transform:translateY(-2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:none}}}";
  const shapes = "<path class=\"a\" d=\"M5.5 19.5L5.5 5M2.5 7.5L4.86 5.14A0.9 0.9 0 0 1 6.14 5.14L8.5 7.5\"/><path class=\"x\" d=\"M12 5H21.25\"/><path class=\"y\" d=\"M12 12H18.75\"/><path class=\"z\" d=\"M12 19H16\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="rerank" {css} {shapes} {...props} />
