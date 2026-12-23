<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-home{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-home *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-home .h{animation:pxi-redraw .8s linear,pxi-home-land .8s .3s}@keyframes pxi-home-land{0%{transform:translateY(-5px);animation-timing-function:cubic-bezier(.55,0,1,.45)}25%{transform:translateY(1.2px) scale(1.1,.85)}55%{transform:translateY(-.8px) scale(.97,1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:none}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-home .h{stroke-dasharray:1;transform-origin:50% 100%}";
  const shapes = "<path class=\"h\" pathLength=\"1\" d=\"M3.25 10.54A2 2 0 0 1 3.98 9L10.35 3.76A2.6 2.6 0 0 1 13.65 3.76L20.02 9A2 2 0 0 1 20.75 10.54L20.75 17A4.25 4.25 0 0 1 16.5 21.25L7.5 21.25A4.25 4.25 0 0 1 3.25 17Z\"/><path d=\"M9.25 21.25V16.75A2.75 2.75 0 0 1 14.75 16.75V21.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="home" {css} {shapes} {...props} />
