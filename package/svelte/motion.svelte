<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-motion{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-motion *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-motion .k{animation:pxi-motion-spin .65s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-motion-spin{from{transform:rotate(-90deg) scale(.8)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-motion .a{animation:pxi-motion-a .65s}@keyframes pxi-motion-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateX(3px)}65%{transform:translateX(-.6px)}}}";
  const shapes = "<path class=\"k\" d=\"M7.86 4.84A1.5 1.5 0 0 1 10.14 4.84L15.42 11.03A1.5 1.5 0 0 1 15.42 12.97L10.14 19.16A1.5 1.5 0 0 1 7.86 19.16L2.58 12.97A1.5 1.5 0 0 1 2.58 11.03Z\"/><path class=\"a\" d=\"M14.75 4.25L20.84 10.99A1.5 1.5 0 0 1 20.84 13.01L14.75 19.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="motion" {css} {shapes} {...props} />
