<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-agent-error{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-error *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-error .h{animation:pxi-agent-error-h .9s}@keyframes pxi-agent-error-h{0%{animation-timing-function:ease-in-out}7%{transform:translateX(-2.2px) rotate(-5deg);animation-timing-function:ease-in-out}15%{transform:translateX(2.2px) rotate(5deg);animation-timing-function:ease-in-out}23%{transform:translateX(-1.9px) rotate(-4deg);animation-timing-function:ease-in-out}31%{transform:translateX(1.6px) rotate(3deg);animation-timing-function:ease-in-out}39%{transform:translateX(-1px);animation-timing-function:ease-in-out}50%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-error .e{animation:pxi-agent-error-e .9s}@keyframes pxi-agent-error-e{0%{animation-timing-function:steps(1)}7%{transform:scale(1,.1);animation-timing-function:steps(1)}13%{transform:scale(1,1.4);animation-timing-function:steps(1)}19%{transform:scale(1,.1);animation-timing-function:steps(1)}25%{transform:scale(1,1.4);animation-timing-function:steps(1)}31%{transform:scale(1,.1);animation-timing-function:steps(1)}60%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-error .s{animation:pxi-agent-error-s .9s}@keyframes pxi-agent-error-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}34%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:rotate(8deg) scale(1.35)}82%{transform:scale(.97)}}}.pxi-agent-error .h{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<g class=\"h\"><path class=\"h\" d=\"M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25\"/><path class=\"a\" d=\"M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z\"/><path class=\"e\" d=\"M8.75 12.5V14.25M13.75 12.5V14.25\"/></g><path class=\"s\" d=\"M15.85 16L20.65 20.8M20.65 16L15.85 20.8\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="agent-error" {css} {shapes} {...props} />
