<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-bitcoin{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-bitcoin *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-bitcoin .c{animation:pxi-bitcoin-c .95s}@keyframes pxi-bitcoin-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:translateY(1px) scale(1.05,.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}32%{transform:translateY(-1.6px) scale(.05,1.02);animation-timing-function:cubic-bezier(.45,0,.2,1)}50%{transform:translateY(-1.6px) scale(-1,1);animation-timing-function:cubic-bezier(.45,0,.2,1)}66%{transform:translateY(-.6px) scale(.05,1);animation-timing-function:cubic-bezier(.55,0,1,.45)}80%{transform:translateY(.6px) scale(1.06,.95);animation-timing-function:cubic-bezier(.23,1,.32,1)}94%{transform:none}}}.pxi-bitcoin .c{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"c\"><path d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path d=\"M9.5 7.75V16.25M8.25 7.75H12.9A2.1 2.1 0 0 1 12.9 11.95H9.5H13.4A2.15 2.15 0 0 1 13.4 16.25H8.25M10.5 7.75V6.4M12.9 7.75V6.4M10.5 17.6V16.25M12.9 17.6V16.25\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="bitcoin" {css} {shapes} {...props} />
