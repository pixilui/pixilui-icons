<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-fullscreen{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-fullscreen *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fullscreen .tl{animation:pxi-fullscreen-tl .75s}@keyframes pxi-fullscreen-tl{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(2.8px,2.8px)}36%{transform:translate(2.8px,2.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(-1.6px,-1.6px)}82%{transform:translate(0.2px,0.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fullscreen .tr{animation:pxi-fullscreen-tr .75s}@keyframes pxi-fullscreen-tr{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-2.8px,2.8px)}36%{transform:translate(-2.8px,2.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(1.6px,-1.6px)}82%{transform:translate(-0.2px,0.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fullscreen .br{animation:pxi-fullscreen-br .75s}@keyframes pxi-fullscreen-br{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(-2.8px,-2.8px)}36%{transform:translate(-2.8px,-2.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(1.6px,1.6px)}82%{transform:translate(-0.2px,-0.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-fullscreen .bl{animation:pxi-fullscreen-bl .75s}@keyframes pxi-fullscreen-bl{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}28%{transform:translate(2.8px,-2.8px)}36%{transform:translate(2.8px,-2.8px);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translate(-1.6px,1.6px)}82%{transform:translate(0.2px,-0.2px)}}}";
  const shapes = "<path class=\"tl\" d=\"M8 3H7.5A4.5 4.5 0 0 0 3 7.5V8\"/><path class=\"tr\" d=\"M16 3H16.5A4.5 4.5 0 0 1 21 7.5V8\"/><path class=\"br\" d=\"M16 21L16.5 21A4.5 4.5 0 0 0 21 16.5L21 16\"/><path class=\"bl\" d=\"M8 21L7.5 21A4.5 4.5 0 0 1 3 16.5L3 16\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="fullscreen" {css} {shapes} {...props} />
