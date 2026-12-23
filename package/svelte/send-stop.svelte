<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-send-stop{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-send-stop *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-send-stop .n{animation:pxi-send-stop-fly .5s}@keyframes pxi-send-stop-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}32%{transform:translateY(-9px);opacity:0}33%{transform:translateY(9px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}.pxi-send-stop .x{transition:translate .26s cubic-bezier(.55,0,1,.45),opacity .2s}.pxi-send-stop .y{transition:opacity .15s}[data-state=running] .pxi-send-stop .x{translate:0 -9px}[data-state=running] .pxi-send-stop .y{animation:pxi-send-stop-in .45s cubic-bezier(.34,1.56,.64,1) .08s both}@keyframes pxi-send-stop-in{from{transform:scale(.4) rotate(-90deg);opacity:0}}}.pxi-send-stop .y,[data-state=running] .pxi-send-stop .x{opacity:0}[data-state=running] .pxi-send-stop .y{opacity:1}";
  const shapes = "<g class=\"x\"><path class=\"n\" d=\"M12 19.25L12 5M5.75 11L11.29 5.46A1 1 0 0 1 12.71 5.46L18.25 11\"/></g><path class=\"y\" d=\"M4.5 8.5A4 4 0 0 1 8.5 4.5L15.5 4.5A4 4 0 0 1 19.5 8.5L19.5 15.5A4 4 0 0 1 15.5 19.5L8.5 19.5A4 4 0 0 1 4.5 15.5Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="send-stop" {css} {shapes} {...props} />
