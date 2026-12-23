<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-step-done{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-step-done *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-done .c{animation:pxi-step-done-c .5s}@keyframes pxi-step-done-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-1.8px)}65%{transform:translateY(.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-done .l{animation:pxi-draw .24s cubic-bezier(.23,1,.32,1) calc(var(--i)*90ms) both}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-done .k{animation:pxi-redraw .7s linear}[data-state=done] .pxi-step-done .k{animation:pxi-draw .32s cubic-bezier(.23,1,.32,1) .2s both}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-step-done .l,.pxi-step-done .k{stroke-dasharray:1}";
  const shapes = "<path class=\"c\" d=\"M7.75 3.45A1.7 1.7 0 0 1 9.45 1.75L13.05 1.75A1.7 1.7 0 0 1 14.75 3.45L14.75 3.8A1.7 1.7 0 0 1 13.05 5.5L9.45 5.5A1.7 1.7 0 0 1 7.75 3.8Z\"/><path class=\"l\" pathLength=\"1\" style=\"--i:0\" d=\"M7.25 11L15 11\"/><path class=\"l\" pathLength=\"1\" style=\"--i:1\" d=\"M7.25 15L10.5 15\"/><path class=\"b\" d=\"M7.75 3.5H7.25A4 4 0 0 0 3.25 7.5V17.5A4 4 0 0 0 7.25 21.5H10.25M14.75 3.5H15.25A4 4 0 0 1 19.25 7.5V13\"/><path class=\"k\" pathLength=\"1\" d=\"M13.5 19.4L15.71 21.48A0.4 0.4 0 0 0 16.27 21.46L21 16.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="step-done" {css} {shapes} {...props} />
