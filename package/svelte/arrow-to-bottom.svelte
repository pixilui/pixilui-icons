<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-to-bottom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-to-bottom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-to-bottom .a{animation:pxi-arrow-to-bottom-a .9s}@keyframes pxi-arrow-to-bottom-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(0,-4px);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(0,1.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(-0px,-2.6px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translate(0,0.9px);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translate(-0px,-0.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-to-bottom .l{animation:pxi-arrow-to-bottom-l .9s}@keyframes pxi-arrow-to-bottom-l{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translate(0,2px);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(-0px,-0.4px)}62%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(0,1px)}90%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M19 20.75L5 20.75\"/><path class=\"a\" d=\"M12 3.25L12 16.25M17.25 11.25L12.64 15.86A0.9 0.9 0 0 1 11.36 15.86L6.75 11.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-to-bottom" {css} {shapes} {...props} />
