<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-skull{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-skull *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skull .h{animation:pxi-skull-h 1.05s}@keyframes pxi-skull-h{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(-1.6px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(.4px) rotate(-6deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(-1.6px) rotate(-9deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(.4px) rotate(-5deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(-1.2px) rotate(5deg);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(.2px) rotate(2deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-skull .j{animation:pxi-skull-j 1.05s}@keyframes pxi-skull-j{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}12%{transform:translateY(2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}22%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}34%{transform:translateY(2px);animation-timing-function:cubic-bezier(.55,0,1,.45)}44%{transform:translateY(-1px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translateY(1.4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}68%{transform:translateY(-.6px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:none}}}.pxi-skull .h{transform-box:view-box;transform-origin:12px 19px}";
  const shapes = "<g class=\"h\"><path d=\"M6 16.4A8.25 8.25 0 1 1 18 16.4V17A1.75 1.75 0 0 1 16.25 18.75H7.75A1.75 1.75 0 0 1 6 17Z\"/><path d=\"M7.5 11.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0ZM13.7 11.75a1.4 1.4 0 1 1 2.8 0a1.4 1.4 0 1 1 -2.8 0Z\"/><path d=\"M12 14.5V14.75\"/><path class=\"j\" d=\"M9 18.75V21.5M12 18.75V21.5M15 18.75V21.5\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="skull" {css} {shapes} {...props} />
