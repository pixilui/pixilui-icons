<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-timeout{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-timeout *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timeout .h{animation:pxi-timeout-sweep .7s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-timeout-sweep{from{transform:rotate(-1turn)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-timeout .v{animation:pxi-timeout-v .5s calc(var(--i)*60ms)}@keyframes pxi-timeout-v{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateX(-2px)}65%{transform:translateX(.5px)}}:is([data-working],[aria-busy=true]) .pxi-timeout .h{animation:pxi-timeout-tick 2.4s steps(8) infinite}@keyframes pxi-timeout-tick{to{transform:rotate(1turn)}}}.pxi-timeout .h{transform-box:view-box;transform-origin:12.5px 13.5px}[data-pxi-paused] .pxi-timeout *{animation-play-state:paused!important}";
  const shapes = "<path d=\"M9.75 2.25H15.25M4.38 12.07A8.25 8.25 0 1 1 11.07 21.62M18.4 7.6L19.75 6.25\"/><path class=\"v\" style=\"--i:0\" d=\"M2.75 16.25L6.75 16.25\"/><path class=\"v\" style=\"--i:1\" d=\"M4.5 19.75L8.25 19.75\"/><path class=\"h\" d=\"M12.5 13.5L15.75 10.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="timeout" {css} {shapes} {...props} />
