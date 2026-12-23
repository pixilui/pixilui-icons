<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-robot-vacuum{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-robot-vacuum *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-vacuum .v{animation:pxi-robot-vacuum-v 1.25s}@keyframes pxi-robot-vacuum-v{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}16%{transform:translateX(.6px) rotate(-30deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}44%{transform:translateX(-4px) rotate(14deg)}52%{transform:translateX(-4px) rotate(14deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}80%{transform:translateX(.5px) rotate(-4deg)}95%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-vacuum .d{animation:pxi-robot-vacuum-d 1.25s}@keyframes pxi-robot-vacuum-d{0%,22%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}42%{transform:translateX(3px) scale(0)}74%{transform:translateX(-.6px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}92%{transform:scale(1.18)}100%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-robot-vacuum .e{animation:pxi-robot-vacuum-e 1.25s}@keyframes pxi-robot-vacuum-e{0%,24%{transform:none;animation-timing-function:cubic-bezier(.55,0,1,.45)}46%{transform:translateX(3px) scale(0)}80%{transform:translateX(-.6px) scale(0);animation-timing-function:cubic-bezier(.23,1,.32,1)}95%{transform:scale(1.18)}100%{transform:none}}}.pxi-robot-vacuum .v{transform-box:view-box;transform-origin:14.25px 12px}";
  const shapes = "<g class=\"v\"><path d=\"M6.75 12a7.5 7.5 0 1 1 15 0a7.5 7.5 0 1 1 -15 0Z\"/><path class=\"b\" d=\"M8.9 6.9A9 9 0 0 0 8.9 17.1\"/><path d=\"M12.85 12a2.4 2.4 0 1 1 4.8 0a2.4 2.4 0 1 1 -4.8 0Z\"/></g><path class=\"d\" d=\"M2.7 8a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM3 8L3.01 8\"/><path class=\"e\" d=\"M2.2 12.75a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM2.5 12.75L2.51 12.75\"/><path class=\"d\" d=\"M3.7 17a0.3 0.3 0 1 1 0.6 0a0.3 0.3 0 1 1 -0.6 0ZM4 17L4.01 17\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="robot-vacuum" {css} {shapes} {...props} />
