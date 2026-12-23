<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-agent-hook{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-agent-hook *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-agent-hook .h{animation:pxi-agent-hook-h 1.1s}@keyframes pxi-agent-hook-h{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translateY(2.2px) rotate(3deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}40%{transform:translateY(2.2px) rotate(-3deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-1.8px) rotate(-9deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}76%{transform:translateY(.4px) rotate(6deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}90%{transform:rotate(-2deg)}100%{transform:translateY(0)}}}.pxi-agent-hook .h{transform-box:view-box;transform-origin:15px 2.2px}";
  const shapes = "<g class=\"h\"><path d=\"M13.25 3.9a1.75 1.75 0 1 1 3.5 0a1.75 1.75 0 1 1 -3.5 0Z\"/><path d=\"M15 5.65V15.25A5.5 5.5 0 0 1 4 15.25V11.75\"/><path d=\"M4 11.25L7.6 14.4\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="agent-hook" {css} {shapes} {...props} />
