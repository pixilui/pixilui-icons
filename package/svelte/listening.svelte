<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-listening{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-listening *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-listening path{animation:pxi-listening-wave .8s ease-in-out calc(var(--i)*60ms)}:is([data-working],[aria-busy=true]) .pxi-listening path{animation:pxi-listening-wave .9s ease-in-out calc(var(--i)*70ms) infinite}@keyframes pxi-listening-wave{40%{transform:scaleY(.3)}75%{transform:scaleY(1.1)}}}[data-pxi-paused] .pxi-listening *{animation-play-state:paused!important}";
  const shapes = "<path style=\"--i:0\" d=\"M3 10.75L3 13.25\"/><path style=\"--i:1\" d=\"M6 7.5L6 16.5\"/><path style=\"--i:2\" d=\"M9 4.25L9 19.75\"/><path style=\"--i:3\" d=\"M12 9L12 15\"/><path style=\"--i:4\" d=\"M15 6L15 18\"/><path style=\"--i:5\" d=\"M18 8.25L18 15.75\"/><path style=\"--i:6\" d=\"M21 10.75L21 13.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="listening" {css} {shapes} {...props} />
