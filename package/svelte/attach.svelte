<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-attach{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-attach *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-attach .r{animation:pxi-redraw .7s linear}@keyframes pxi-redraw{0%{stroke-dashoffset:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}34%{opacity:1}40%{stroke-dashoffset:-1;opacity:0}41%{stroke-dashoffset:1;opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{opacity:1}to{stroke-dashoffset:0}}}.pxi-attach .r{stroke-dasharray:1}";
  const shapes = "<path class=\"r\" pathLength=\"1\" d=\"M17.76 12.92L12.94 18.66A4.75 4.75 0 0 1 5.66 12.55L12.57 4.32A3.25 3.25 0 0 1 17.55 8.5L10.96 16.35A1.75 1.75 0 0 1 8.28 14.1L13.42 7.97\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="attach" {css} {shapes} {...props} />
