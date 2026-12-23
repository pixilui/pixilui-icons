<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-done{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-done *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-done .c{animation:pxi-redraw .6s linear}[data-state=done] .pxi-done .o{animation:pxi-draw .5s cubic-bezier(.23,1,.32,1) both}[data-state=done] .pxi-done .c{animation:pxi-draw .3s cubic-bezier(.23,1,.32,1) .28s both}[data-state=done] .pxi-done .p{animation:pxi-pop .6s cubic-bezier(.34,1.56,.64,1)}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}@keyframes pxi-pop{from{transform:scale(.6)}}}.pxi-done .o,.pxi-done .c{stroke-dasharray:1}";
  const shapes = "<g class=\"p\"><path class=\"o\" pathLength=\"1\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"c\" pathLength=\"1\" d=\"M8 12.25L10.6 14.81A0.4 0.4 0 0 0 11.18 14.79L16 9.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="done" {css} {shapes} {...props} />
