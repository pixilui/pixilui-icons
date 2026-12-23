<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-webhook{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-webhook *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-webhook .g{animation:pxi-webhook-spin .8s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-webhook-spin{to{transform:rotate(1turn)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-webhook .d{animation:pxi-pop0 .4s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*90ms + 150ms) both}[data-state=sent] .pxi-webhook .a{animation:pxi-draw .35s cubic-bezier(.23,1,.32,1) calc(var(--i)*110ms) both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-pop0{from{transform:scale(0)}}}.pxi-webhook .g{transform-box:view-box;transform-origin:12px 13.5px}.pxi-webhook .a{stroke-dasharray:1}";
  const shapes = "<g class=\"g\"><path class=\"a\" pathLength=\"1\" style=\"--i:0\" d=\"M17.5 16.69L10.22 16.69A3.75 3.75 0 1 1 5.19 13.17\"/><path class=\"a\" pathLength=\"1\" style=\"--i:1\" d=\"M6.49 16.67L10.13 10.36A3.75 3.75 0 1 1 15.69 7.77\"/><path class=\"a\" pathLength=\"1\" style=\"--i:2\" d=\"M12.01 7.14L15.65 13.45A3.75 3.75 0 1 1 15.12 19.56\"/><path class=\"d\" style=\"--i:0\" d=\"M11.7 7.12a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM12 7.12L12.01 7.12\"/><path class=\"d\" style=\"--i:1\" d=\"M17.23 16.69a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM17.53 16.69L17.54 16.69\"/><path class=\"d\" style=\"--i:2\" d=\"M6.17 16.69a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM6.47 16.69L6.48 16.69\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="webhook" {css} {shapes} {...props} />
