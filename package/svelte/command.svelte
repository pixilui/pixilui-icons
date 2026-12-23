<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-command{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-command *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-command .s{animation:pxi-command-s .6s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-command-s{from{transform:rotate(-.5turn) scale(.5)}}}";
  const shapes = "<path class=\"s\" d=\"M6.75 20.25L17.25 3.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="command" {css} {shapes} {...props} />
