<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-arrow-left-circle{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-arrow-left-circle *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-left-circle .a{animation:pxi-arrow-left-circle-a .85s}@keyframes pxi-arrow-left-circle-a{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(2.4px,-0px);opacity:1;animation-timing-function:cubic-bezier(.55,0,1,.45)}38%{transform:translate(-9px,0) scale(.7);opacity:0}39%{transform:translate(9px,0) scale(.7);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}48%{opacity:1}66%{transform:translate(-1.8px,0) scale(1.06)}84%{transform:translate(0.3px,-0px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-arrow-left-circle .r{animation:pxi-arrow-left-circle-r .85s}@keyframes pxi-arrow-left-circle-r{0%{animation-timing-function:cubic-bezier(.23,1,.32,1)}20%{transform:translate(0.8px,-0px) scale(.96);animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{transform:translate(-2px,0) scale(1.03);animation-timing-function:cubic-bezier(.23,1,.32,1)}52%{transform:translate(0.8px,-0px)}66%{transform:translate(-0.8px,0)}84%{transform:none}}}";
  const shapes = "<path class=\"r\" d=\"M2.75 12a9.25 9.25 0 1 1 18.5 0a9.25 9.25 0 1 1 -18.5 0Z\"/><path class=\"a\" d=\"M16.25 12L8 12M11.25 15.5L8.39 12.64A0.9 0.9 0 0 1 8.39 11.36L11.25 8.5\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="arrow-left-circle" {css} {shapes} {...props} />
