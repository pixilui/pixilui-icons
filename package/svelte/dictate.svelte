<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-dictate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-dictate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dictate .c{animation:pxi-dictate-c .6s}@keyframes pxi-dictate-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(-2.6px)}65%{transform:translateY(.6px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-dictate .w{animation:pxi-rdraw .4s cubic-bezier(.23,1,.32,1) .12s both}[data-state=listening] .pxi-dictate .c{animation:pxi-dictate-l 1.1s ease-in-out infinite}@keyframes pxi-dictate-l{50%{transform:scale(1.1)}}@keyframes pxi-rdraw{0%{stroke-dashoffset:-1;opacity:0}1%{opacity:1}}}.pxi-dictate .w{stroke-dasharray:1}[data-pxi-paused] .pxi-dictate *{animation-play-state:paused!important}";
  const shapes = "<path class=\"c\" d=\"M8.25 6.25A3.75 3.75 0 0 1 12 2.5L12 2.5A3.75 3.75 0 0 1 15.75 6.25L15.75 11.25A3.75 3.75 0 0 1 12 15L12 15A3.75 3.75 0 0 1 8.25 11.25Z\"/><path class=\"w\" pathLength=\"1\" style=\"--i:0\" d=\"M12 18.75A7.25 7.25 0 0 1 4.75 11.5\"/><path class=\"w\" pathLength=\"1\" style=\"--i:1\" d=\"M12 18.75A7.25 7.25 0 0 0 19.25 11.5\"/><path d=\"M12 18.75L12 21.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="dictate" {css} {shapes} {...props} />
