<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-key-rotate{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-key-rotate *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-rotate .k{animation:pxi-key-rotate-k 1.05s}@keyframes pxi-key-rotate-k{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(-40deg) scale(.92);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(392deg) scale(1.04);animation-timing-function:cubic-bezier(.23,1,.32,1)}80%{transform:rotate(353deg)}100%{transform:rotate(360deg)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-key-rotate .a{animation:pxi-key-rotate-a 1.05s}@keyframes pxi-key-rotate-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}14%{transform:rotate(24deg);animation-timing-function:cubic-bezier(.45,0,.2,1)}62%{transform:rotate(-380deg);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:rotate(-356deg)}100%{transform:rotate(-360deg)}}}.pxi-key-rotate .k{transform-box:view-box;transform-origin:12px 12px}.pxi-key-rotate .a{transform-box:view-box;transform-origin:12px 12px}";
  const shapes = "<g class=\"k\"><path d=\"M5.25 15.25a3.5 3.5 0 1 1 7 0a3.5 3.5 0 1 1 -7 0Z\"/><path d=\"M11.3 12.7L18.25 5.75M15.5 8.5L17.75 10.75\"/></g><path class=\"a\" d=\"M3.25 9.75A9.25 9.25 0 0 1 11.5 2.75\"/><path class=\"a\" d=\"M20.75 14.25A9.25 9.25 0 0 1 12.5 21.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="key-rotate" {css} {shapes} {...props} />
