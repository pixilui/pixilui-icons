<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-cloud-download{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-cloud-download *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-download .c{animation:pxi-cloud-download-c .8s}@keyframes pxi-cloud-download-c{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:scale(1.05,.93);animation-timing-function:cubic-bezier(.23,1,.32,1)}46%{transform:translateY(-1.5px) scale(.98,1.03)}74%{transform:translateY(.4px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-cloud-download .a{animation:pxi-cloud-download-a .8s}@keyframes pxi-cloud-download-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translateY(-1.4px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}40%{transform:translateY(7px);opacity:0}41%{transform:translateY(-6px);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}62%{transform:translateY(1.5px);opacity:1;animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translateY(-.5px)}}}.pxi-cloud-download .c{transform-box:view-box;transform-origin:12px 16.75px}";
  const shapes = "<g class=\"c\"><path d=\"M7.25 16.75A4.6 4.6 0 0 1 6.4 7.65A5.9 5.9 0 0 1 17.9 8.45A4.25 4.25 0 0 1 17.25 16.74\"/></g><g class=\"a\"><path d=\"M12 11.25V20.6M8.9 17.9L11.36 20.36A0.9 0.9 0 0 0 12.64 20.36L15.1 17.9\"/></g>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="cloud-download" {css} {shapes} {...props} />
