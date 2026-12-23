<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-step-over{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-step-over *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-over .l{animation:pxi-step-over-l .85s}@keyframes pxi-step-over-l{0%,0%{stroke-dashoffset:0;opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{stroke-dashoffset:-1;opacity:1}14.1%,18%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}19%{opacity:1}52%{stroke-dashoffset:0;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-over .h{animation:pxi-step-over-h .85s}@keyframes pxi-step-over-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:translateY(2px);opacity:0}13%,40%{transform:translate(-3px,-4px) rotate(-40deg);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{opacity:1}58%{transform:translate(.4px,.9px) rotate(6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-step-over .d{animation:pxi-step-over-d .85s}@keyframes pxi-step-over-d{0%,16%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(1px) scale(1.25,.6)}46%{transform:translateY(1px) scale(1.25,.6);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-1.3px) scale(.95,1.08);animation-timing-function:cubic-bezier(.55,0,1,.45)}82%{transform:none}}}.pxi-step-over [pathLength]{stroke-dasharray:1}.pxi-step-over .d{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<path class=\"l\" pathLength=\"1\" d=\"M3.25 13.5A9 9 0 0 1 20.2 10.6\"/><path class=\"h\" d=\"M20.75 5.75V11H15.5\"/><path class=\"d\" d=\"M10 18a2 2 0 1 1 4 0a2 2 0 1 1 -4 0Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="step-over" {css} {shapes} {...props} />
