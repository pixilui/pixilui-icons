<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-agent-idle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-idle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-idle .h{animation:pxi-agent-idle-h 1.4s}@keyframes pxi-agent-idle-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(1.4px) scale(1.05,.88);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-.8px) scale(.98,1.06);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-idle .e{animation:pxi-agent-idle-e 1.4s}@keyframes pxi-agent-idle-e{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}30%{transform:translateY(2.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}60%{transform:translateY(-1.2px);animation-timing-function:cubic-bezier(.45,0,.2,1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-idle .z{animation:pxi-agent-idle-z 1.4s}@keyframes pxi-agent-idle-z{0%{animation-timing-function:linear}26%{transform:translate(1.4px,-3px) rotate(10deg);opacity:0}27%,34%{transform:translate(-5.4px,6px) rotate(-24deg) scale(.3);opacity:0;animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{opacity:1}84%{transform:translate(.4px,-.6px) rotate(5deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}98%{transform:none}}}.pxi-agent-idle .h{transform-box:view-box;transform-origin:9.75px 21px}";
  const shapes = "<g class=\"h\"><path d=\"M2.5 13.65A3.9 3.9 0 0 1 6.4 9.75L13.1 9.75A3.9 3.9 0 0 1 17 13.65L17 17.1A3.9 3.9 0 0 1 13.1 21L6.4 21A3.9 3.9 0 0 1 2.5 17.1Z\"/><path d=\"M9.75 9.75V7.5\"/><path d=\"M8.4 6.1a1.35 1.35 0 1 1 2.7 0a1.35 1.35 0 1 1 -2.7 0Z\"/></g><path class=\"e\" d=\"M5.9 14.5A1.4 1.4 0 0 0 8.4 14.5M11.1 14.5A1.4 1.4 0 0 0 13.6 14.5\"/><path class=\"z\" d=\"M17.4 2.75L20.84 2.75A0.3 0.3 0 0 1 21.06 3.25L17.84 6.9A0.3 0.3 0 0 0 18.06 7.4L21.5 7.4\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="agent-idle" {css} {shapes} {...props} />
