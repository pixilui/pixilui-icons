<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-download{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-download *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-download .a{animation:pxi-download-fly .6s}@keyframes pxi-download-fly{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}30%{transform:translate(0px,8px);opacity:0}31%{transform:translate(0px,-6.8px);opacity:0;animation-timing-function:cubic-bezier(.34,1.56,.64,1)}to{transform:none;opacity:1}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-download .t{animation:pxi-download-t .6s}@keyframes pxi-download-t{45%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(1.2px) scaleX(1.12)}80%{transform:translateY(-.3px)}}}";
  const shapes = "<path class=\"a\" d=\"M12 3L12 15M7 10.25L11.29 14.54A1 1 0 0 0 12.71 14.54L17 10.25\"/><path class=\"t\" d=\"M3.25 15.75L3.25 17A3.75 3.75 0 0 0 7 20.75L17 20.75A3.75 3.75 0 0 0 20.75 17L20.75 15.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="download" {css} {shapes} {...props} />
