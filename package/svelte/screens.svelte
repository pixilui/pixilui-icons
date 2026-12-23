<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-screens{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-screens *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-screens .o{animation:pxi-redraw .8s linear}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-screens .b{animation:pxi-screens-b .8s}@keyframes pxi-screens-b{40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}55%{transform:scaleY(.7)}75%{transform:scaleY(1.08)}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-screens .o{stroke-dasharray:1}.pxi-screens .b{transform-origin:50% 100%}";
  const shapes = "<path class=\"o\" pathLength=\"1\" d=\"M2.25 7.25A4.25 4.25 0 0 1 6.5 3L17.5 3A4.25 4.25 0 0 1 21.75 7.25L21.75 12.75A4.25 4.25 0 0 1 17.5 17L6.5 17A4.25 4.25 0 0 1 2.25 12.75Z\"/><path class=\"b\" d=\"M12 17V21M8.25 21H15.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="screens" {css} {shapes} {...props} />
