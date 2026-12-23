<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-transformer-model{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-transformer-model *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-transformer-model .l{animation:pxi-transformer-model-l .62s calc(var(--i)*170ms)}@keyframes pxi-transformer-model-l{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}26%{transform:translateX(-1.4px) scale(.88,.7);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(1px) scale(1.05,1.22)}100%{transform:translateX(0) scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-transformer-model .s{animation:pxi-transformer-model-s 1.05s}@keyframes pxi-transformer-model-s{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,20%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}21%{opacity:1}66%{stroke-dashoffset:0;opacity:1}}}.pxi-transformer-model [pathLength]{stroke-dasharray:1}";
  const shapes = "<path class=\"l\" style=\"--i:2\" d=\"M8 4.3A1.8 1.8 0 0 1 9.8 2.5L19.2 2.5A1.8 1.8 0 0 1 21 4.3L21 5.7A1.8 1.8 0 0 1 19.2 7.5L9.8 7.5A1.8 1.8 0 0 1 8 5.7Z\"/><path class=\"l\" style=\"--i:1\" d=\"M8 11.3A1.8 1.8 0 0 1 9.8 9.5L19.2 9.5A1.8 1.8 0 0 1 21 11.3L21 12.7A1.8 1.8 0 0 1 19.2 14.5L9.8 14.5A1.8 1.8 0 0 1 8 12.7Z\"/><path class=\"l\" style=\"--i:0\" d=\"M8 18.3A1.8 1.8 0 0 1 9.8 16.5L19.2 16.5A1.8 1.8 0 0 1 21 18.3L21 19.7A1.8 1.8 0 0 1 19.2 21.5L9.8 21.5A1.8 1.8 0 0 1 8 19.7Z\"/><path class=\"s\" pathLength=\"1\" d=\"M8 19H5.75A2.75 2.75 0 0 1 3 16.25V7.75A2.75 2.75 0 0 1 5.75 5H8\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="transformer-model" {css} {shapes} {...props} />
