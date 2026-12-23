<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-agent-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-add .h{animation:pxi-agent-add-h .95s}@keyframes pxi-agent-add-h{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}16%{transform:translateY(6px) scale(.5);opacity:0}17%,22%{transform:translateY(8px) scale(.4);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}28%{opacity:1}48%{transform:translateY(-1.4px) scale(1.05)}66%{transform:translateY(.3px)}80%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-add .e{animation:pxi-agent-add-e .95s}@keyframes pxi-agent-add-e{0%,50%{transform:none}56%{transform:scale(1,.1)}64%{transform:scale(1)}70%{transform:scale(1,.1)}78%{transform:scale(1)}100%{transform:scale(1)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-add .s{animation:pxi-agent-add-s .95s}@keyframes pxi-agent-add-s{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}12%{transform:scale(0)}46%{transform:rotate(-180deg) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}74%{transform:rotate(10deg) scale(1.3)}92%{transform:scale(.98)}}}.pxi-agent-add .h{transform-box:view-box;transform-origin:12px 20px}";
  const shapes = "<g class=\"h\"><path class=\"h\" d=\"M12.25 20H8A4.25 4.25 0 0 1 3.75 15.75V12.25A4.25 4.25 0 0 1 8 8H16A4.25 4.25 0 0 1 20.25 12.25V12.75M12 8V5.25\"/><path class=\"a\" d=\"M10.6 3.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z\"/><path class=\"e\" d=\"M8.75 12.5V14.25M13.75 12.5V14.25\"/></g><path class=\"s\" d=\"M18.25 15.25L18.25 21.25M15.25 18.25L21.25 18.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="agent-add" {css} {shapes} {...props} />
