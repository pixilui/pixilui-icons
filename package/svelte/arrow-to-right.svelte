<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-to-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-to-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-to-right .a{animation:pxi-arrow-to-right-a .9s}@keyframes pxi-arrow-to-right-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(-4px,0);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(1.8px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(-2.6px,-0px);animation-timing-function:cubic-bezier(.55,0,1,.45)}66%{transform:translate(0.9px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}84%{transform:translate(-0.3px,-0px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-to-right .l{animation:pxi-arrow-to-right-l .9s}@keyframes pxi-arrow-to-right-l{0%,32%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}42%{transform:translate(2px,0);animation-timing-function:cubic-bezier(.23,1,.32,1)}56%{transform:translate(-0.4px,-0px)}62%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translate(1px,0)}90%{transform:none}}}";
  const shapes = "<path class=\"l\" d=\"M20.75 5L20.75 19\"/><path class=\"a\" d=\"M3.25 12L16.25 12M11.25 6.75L15.86 11.36A0.9 0.9 0 0 1 15.86 12.64L11.25 17.25\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-to-right" {css} {shapes} {...props} />
