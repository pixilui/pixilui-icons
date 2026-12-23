<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-loss-curve{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-loss-curve *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-loss-curve .c{animation:pxi-loss-curve-c 1.15s}@keyframes pxi-loss-curve-c{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}21%{opacity:1}62%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-loss-curve .d{animation:pxi-loss-curve-d 1.15s}@keyframes pxi-loss-curve-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}10%{transform:scale(0)}18%{transform:translate(-12.6px,-12.7px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}24%{transform:translate(-12.4px,-10px) scale(1.16);animation-timing-function:cubic-bezier(.23,1,.32,1)}36%{transform:translate(-8.6px,-3px) scale(1.16);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:scale(1.16)}74%{transform:scale(.8);animation-timing-function:cubic-bezier(.23,1,.32,1)}90%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-loss-curve .x{animation:pxi-loss-curve-x 1.15s}@keyframes pxi-loss-curve-x{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translate(-.5px,.5px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:none}}}.pxi-loss-curve [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"x\" d=\"M3 3V17A4 4 0 0 0 7 21H21.25\"/><path class=\"c\" pathLength=\"1\" d=\"M6.75 4C7.5 12.5 9.5 16.25 18.25 16.75\"/><path class=\"d\" d=\"M17.9 16.75a1.5 1.5 0 1 1 3 0a1.5 1.5 0 1 1 -3 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="loss-curve" {css} {shapes} {...props} />
