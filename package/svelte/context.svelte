<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-context{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-context *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-context .t{animation:pxi-context-fan .6s}@keyframes pxi-context-fan{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}35%{transform:translateY(calc(var(--k)*-3.6px))}62%{transform:translateY(calc(var(--k)*.8px))}82%{transform:none}}}";
  const shapes = "<path class=\"t\" style=\"--k:1\" d=\"M11.22 2.65A1.7 1.7 0 0 1 12.78 2.65L19.67 6.18A1.2 1.2 0 0 1 19.67 8.32L12.78 11.85A1.7 1.7 0 0 1 11.22 11.85L4.33 8.32A1.2 1.2 0 0 1 4.33 6.18Z\"/><path class=\"t\" style=\"--k:.5\" d=\"M3 12.1L11.22 16.35A1.7 1.7 0 0 0 12.78 16.35L21 12.1\"/><path d=\"M3 16.85L11.22 21.1A1.7 1.7 0 0 0 12.78 21.1L21 16.85\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="context" {css} {shapes} {...props} />
