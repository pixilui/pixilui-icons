<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-add{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-add *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-add .r{animation:pxi-add-spin .5s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-add-spin{to{transform:rotate(90deg)}}.pxi-add .r{transition:rotate .4s cubic-bezier(.34,1.56,.64,1)}}[aria-expanded=true] .pxi-add .r{rotate:45deg}";
  const shapes = "<path class=\"r\" d=\"M12 4.25L12 19.75M4.25 12L19.75 12\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="add" {css} {shapes} {...props} />
