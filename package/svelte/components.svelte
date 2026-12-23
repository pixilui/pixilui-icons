<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-components{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-components *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-components .t{animation:pxi-components-shuffle .62s cubic-bezier(.3,1.35,.5,1)}@keyframes pxi-components-shuffle{40%{transform:translate(calc(var(--x)*.5px),calc(var(--y)*.5px)) scale(.82)}to{transform:translate(calc(var(--x)*1px),calc(var(--y)*1px))}}}";
  const shapes = "<path class=\"t\" style=\"--x:11;--y:0\" d=\"M3 5.3A2.3 2.3 0 0 1 5.3 3L7.7 3A2.3 2.3 0 0 1 10 5.3L10 7.7A2.3 2.3 0 0 1 7.7 10L5.3 10A2.3 2.3 0 0 1 3 7.7Z\"/><path class=\"t\" style=\"--x:0;--y:11\" d=\"M14 5.3A2.3 2.3 0 0 1 16.3 3L18.7 3A2.3 2.3 0 0 1 21 5.3L21 7.7A2.3 2.3 0 0 1 18.7 10L16.3 10A2.3 2.3 0 0 1 14 7.7Z\"/><path class=\"t\" style=\"--x:-11;--y:0\" d=\"M14 16.3A2.3 2.3 0 0 1 16.3 14L18.7 14A2.3 2.3 0 0 1 21 16.3L21 18.7A2.3 2.3 0 0 1 18.7 21L16.3 21A2.3 2.3 0 0 1 14 18.7Z\"/><path class=\"t\" style=\"--x:0;--y:-11\" d=\"M3 16.3A2.3 2.3 0 0 1 5.3 14L7.7 14A2.3 2.3 0 0 1 10 16.3L10 18.7A2.3 2.3 0 0 1 7.7 21L5.3 21A2.3 2.3 0 0 1 3 18.7Z\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="components" {css} {shapes} {...props} />
