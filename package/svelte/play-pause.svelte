<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-play-pause{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-play-pause *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){.pxi-play-pause .x,.pxi-play-pause .y{transition:opacity .18s,scale .32s cubic-bezier(.34,1.56,.64,1),rotate .32s cubic-bezier(.34,1.56,.64,1)}.pxi-play-pause .y,[data-state=running] .pxi-play-pause .x{scale:.3;rotate:-60deg}[data-state=running] .pxi-play-pause .y{scale:1;rotate:0deg}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-play-pause .n{animation:pxi-play-pause-n .55s}@keyframes pxi-play-pause-n{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateX(3.2px) scaleX(1.2) scaleY(.9)}65%{transform:translateX(-.8px)}}[data-state=running] .pxi-play-pause .b{animation:pxi-play-pause-b .45s cubic-bezier(.34,1.56,.64,1) calc(var(--i)*80ms + 60ms) both}@keyframes pxi-play-pause-b{from{transform:scaleY(0)}}}.pxi-play-pause .y,[data-state=running] .pxi-play-pause .x{opacity:0}[data-state=running] .pxi-play-pause .y{opacity:1}";
  const shapes = "<g class=\"x\"><path class=\"n\" d=\"M5.5 7.26A2.6 2.6 0 0 1 9.4 5.01L17.91 9.92A2.4 2.4 0 0 1 17.91 14.08L9.4 18.99A2.6 2.6 0 0 1 5.5 16.74Z\"/></g><g class=\"y\"><path class=\"b\" style=\"--i:0\" d=\"M4.75 5.8A1.8 1.8 0 0 1 6.55 4L7.95 4A1.8 1.8 0 0 1 9.75 5.8L9.75 18.2A1.8 1.8 0 0 1 7.95 20L6.55 20A1.8 1.8 0 0 1 4.75 18.2Z\"/><path class=\"b\" style=\"--i:1\" d=\"M14.25 5.8A1.8 1.8 0 0 1 16.05 4L17.45 4A1.8 1.8 0 0 1 19.25 5.8L19.25 18.2A1.8 1.8 0 0 1 17.45 20L16.05 20A1.8 1.8 0 0 1 14.25 18.2Z\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="play-pause" {css} {shapes} {...props} />
