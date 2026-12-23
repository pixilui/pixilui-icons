<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-attached{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-attached *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is([data-state=shown],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-attached .c{animation:pxi-redraw .7s linear}:is([data-state=shown],:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play])) .pxi-attached .p{animation:pxi-attached-p .6s}@keyframes pxi-attached-p{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:rotate(-6deg) translateY(-1px)}65%{transform:rotate(2deg)}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-attached .c{stroke-dasharray:1}";
  const shapes = "<g class=\"p\"><path d=\"M14 2.5H15.5A4.25 4.25 0 0 1 19.75 6.75V17.25A4.25 4.25 0 0 1 15.5 21.5H8.5A4.25 4.25 0 0 1 4.25 17.25V13.75M12 16.75H15.5\"/></g><path class=\"c\" pathLength=\"1\" d=\"M4.25 8V5.5A3.25 3.25 0 0 1 10.75 5.5V9.25A1.75 1.75 0 0 1 7.25 9.25V5.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="attached" {css} {shapes} {...props} />
