<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-agent-loop{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-loop *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-loop .r{animation:pxi-agent-loop-r 1.15s}@keyframes pxi-agent-loop-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}56%{transform:rotate(130deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}76%{transform:rotate(118deg)}92%{transform:rotate(120deg)}100%{transform:rotate(120deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-loop .s{animation:pxi-agent-loop-s 1.15s}@keyframes pxi-agent-loop-s{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:scale(.6);animation-timing-function:cubic-bezier(.45,0,.2,1)}52%{transform:rotate(90deg) scale(1.2);animation-timing-function:cubic-bezier(.23,1,.32,1)}78%{transform:rotate(90deg) scale(.96)}100%{transform:rotate(90deg)}}}.pxi-agent-loop .r{transform-box:view-box;transform-origin:12px 12.75px}";
  const shapes = "<g class=\"r\"><path d=\"M9.9 4.15a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/><path d=\"M17.35 17.05a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/><path d=\"M2.45 17.05a2.1 2.1 0 1 1 4.2 0a2.1 2.1 0 1 1 -4.2 0Z\"/><path d=\"M16.3 5.3A8.6 8.6 0 0 1 20.6 12.75\"/><path d=\"M16.3 20.2A8.6 8.6 0 0 1 7.7 20.2\"/><path d=\"M3.4 12.75A8.6 8.6 0 0 1 7.7 5.3\"/></g><path class=\"s\" d=\"M12 8.85Q12.94 11.81 15.9 12.75Q12.94 13.69 12 16.65Q11.06 13.69 8.1 12.75Q11.06 11.81 12 8.85Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="agent-loop" {css} {shapes} {...props} />
