<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-ai-refusal{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-ai-refusal *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-refusal .b{animation:pxi-ai-refusal-b 1s}@keyframes pxi-ai-refusal-b{0%{animation-timing-function:ease-in-out}16%{transform:translateX(-1.8px) rotate(-4deg);animation-timing-function:ease-in-out}32%{transform:translateX(1.6px) rotate(4deg);animation-timing-function:ease-in-out}48%{transform:translateX(-1.2px) rotate(-3deg);animation-timing-function:ease-in-out}64%{transform:translateX(.7px) rotate(1.5deg);animation-timing-function:ease-in-out}82%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-refusal .s{animation:pxi-ai-refusal-s 1s}@keyframes pxi-ai-refusal-s{0%{stroke-dashoffset:0;opacity:1}10%{stroke-dashoffset:1;opacity:1}11%,40%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}41%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-ai-refusal .c{animation:pxi-ai-refusal-c 1s}@keyframes pxi-ai-refusal-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:rotate(-60deg) scale(.6)}28%{transform:rotate(-60deg) scale(.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:rotate(6deg) scale(1.1)}76%{transform:none}}}.pxi-ai-refusal [pathLength]{stroke-dasharray:1}.pxi-ai-refusal .b{transform-box:view-box;transform-origin:12px 18px}";
  const shapes = "<g class=\"b\"><path d=\"M2.75 8A5 5 0 0 1 7.75 3H16.25A5 5 0 0 1 21.25 8V13.25A5 5 0 0 1 16.25 18.25H10.5L6.6 21.2A.9 .9 0 0 1 5.2 20.5V17.55A5 5 0 0 1 2.75 13.25Z\"/><path class=\"c\" d=\"M8.1 10.6a3.9 3.9 0 1 1 7.8 0a3.9 3.9 0 1 1 -7.8 0Z\"/><path class=\"s\" pathLength=\"1\" d=\"M9.3 7.9L14.7 13.3\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="ai-refusal" {css} {shapes} {...props} />
