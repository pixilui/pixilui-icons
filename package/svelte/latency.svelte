<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-latency{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-latency *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-latency .n{animation:pxi-latency-rev .8s}@keyframes pxi-latency-rev{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}22%{transform:rotate(-62deg);animation-timing-function:ease-in-out}58%{transform:rotate(58deg)}80%{transform:rotate(-6deg)}}}.pxi-latency .n{transform-box:view-box;transform-origin:12px 18px}";
  const shapes = "<path d=\"M9.5 18a2.5 2.5 0 1 1 5 0a2.5 2.5 0 1 1 -5 0Z\"/><path class=\"n\" d=\"M12 15.5L12 9.5\"/><path d=\"M2.75 14.5A9.25 9.25 0 0 1 21.25 14.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="latency" {css} {shapes} {...props} />
