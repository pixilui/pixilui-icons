<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-quantization{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-quantization *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-quantization .c{animation:pxi-quantization-c 1s}@keyframes pxi-quantization-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(-2.4px) scale(1,1.12);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(1.8px) scale(1,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.4px)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-quantization .s{animation:pxi-quantization-s 1s}@keyframes pxi-quantization-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}20%{stroke-dashoffset:-1;opacity:1}20.1%,28%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}29%{opacity:1}72%{stroke-dashoffset:0;opacity:1}}}.pxi-quantization [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"c\" d=\"M3 18.5C8.5 18.5 9.5 5.5 21 5.5\"/><path class=\"s\" pathLength=\"1\" d=\"M3 20.5H7.5V15.75H12V11H16.5V8.25H21\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="quantization" {css} {shapes} {...props} />
