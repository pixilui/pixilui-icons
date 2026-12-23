<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-trace{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-trace *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-trace .l{animation:pxi-draw .6s cubic-bezier(.23,1,.32,1) both}:is([data-working],[aria-busy=true]) .pxi-trace .l{animation:pxi-trace-beat 1.4s linear infinite}@keyframes pxi-trace-beat{0%{stroke-dashoffset:1}50%{stroke-dashoffset:0}to{stroke-dashoffset:-1}}@keyframes pxi-draw{0%{stroke-dashoffset:1;opacity:0}1%{opacity:1}}}.pxi-trace .l{stroke-dasharray:1}[data-pxi-paused] .pxi-trace *{animation-play-state:paused!important}";
  const shapes = "<path class=\"l\" pathLength=\"1\" d=\"M2 12.25L5.44 12.25A0.8 0.8 0 0 0 6.19 11.73L7.91 7.05A0.8 0.8 0 0 1 9.43 7.1L12.37 17.3A0.8 0.8 0 0 0 13.87 17.39L15.8 12.74A0.8 0.8 0 0 1 16.53 12.25L22 12.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="trace" {css} {shapes} {...props} />
