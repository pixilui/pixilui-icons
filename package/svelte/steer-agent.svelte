<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-steer-agent{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-steer-agent *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-steer-agent .a{animation:pxi-steer-agent-a 1.05s}@keyframes pxi-steer-agent-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}16%{transform:translateX(-.6px) rotate(7deg)}26%{transform:translateX(-.6px) rotate(7deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}68%{transform:rotate(-6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}88%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-steer-agent .o{animation:pxi-steer-agent-o 1.05s}@keyframes pxi-steer-agent-o{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}18%{transform:translateX(-3px);opacity:.2}36%{transform:translateX(-3px);opacity:.2;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateX(1.4px);opacity:1}82%{transform:none}}}.pxi-steer-agent .a{transform-box:view-box;transform-origin:3px 18.5px}";
  const shapes = "<path class=\"o\" d=\"M13.5 18.5H14.5M18.5 18.5H19.5\"/><g class=\"a\"><path d=\"M3 18.5H7.5C13.5 18.5 10.5 7 16.5 7H20.5\"/><path d=\"M17.85 3.6L20.61 6.36A0.9 0.9 0 0 1 20.61 7.64L17.85 10.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="steer-agent" {css} {shapes} {...props} />
