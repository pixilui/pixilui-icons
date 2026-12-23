<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-session-replay{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-session-replay *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-session-replay .c{animation:pxi-session-replay-c 1.3s}@keyframes pxi-session-replay-c{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}22%{transform:translate(-10px,-8.6px) scale(.9)}30%{transform:translate(-10px,-8.6px) scale(.9);animation-timing-function:cubic-bezier(.45,0,.2,1)}46%{transform:translate(-4px,-7.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}58%{transform:translate(-5.6px,-2.6px);animation-timing-function:cubic-bezier(.45,0,.2,1)}78%{transform:translate(.6px,.5px) scale(1)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-session-replay .t{animation:pxi-session-replay-t 1.3s}@keyframes pxi-session-replay-t{0%{opacity:1;animation-timing-function:cubic-bezier(.45,0,.2,1)}18%{opacity:.15}30%{opacity:.15;animation-timing-function:cubic-bezier(.45,0,.2,1)}74%{opacity:1;stroke-dashoffset:-8.9}100%{opacity:1;stroke-dashoffset:-8.9}}}.pxi-session-replay .t{stroke-dasharray:2.31 2.14}";
  const shapes = "<path class=\"t\" d=\"M3 5.5C8 2 10.5 7 7.5 10.5C5 13.6 7.4 16.6 11 14.2\"/><path class=\"c\" d=\"M12.6 13.9A1.3 1.3 0 0 1 14.2 12.2L20.7 14.6A.95 .95 0 0 1 20.75 16.35L18.2 17.4A1.2 1.2 0 0 0 17.55 18.05L16.45 20.7A.95 .95 0 0 1 14.7 20.65Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="session-replay" {css} {shapes} {...props} />
