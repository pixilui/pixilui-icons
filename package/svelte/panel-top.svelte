<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-panel-top{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-panel-top *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-panel-top .d{animation:pxi-panel-top-d .9s}@keyframes pxi-panel-top-d{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}18%{transform:translateY(-5.6px) scale(.7,1);opacity:0}19%,32%{transform:translateY(-5.6px) scale(.7,1);opacity:0;animation-timing-function:cubic-bezier(.55,0,1,.45)}36%{opacity:1}50%{transform:translateY(3px) scale(1.01,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}66%{transform:translateY(-1.4px);animation-timing-function:cubic-bezier(.23,1,.32,1)}82%{transform:translateY(.3px)}94%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-panel-top .f{animation:pxi-panel-top-f .9s}@keyframes pxi-panel-top-f{0%,44%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}54%{transform:translateY(1.6px) scale(1,.96);animation-timing-function:cubic-bezier(.23,1,.32,1)}72%{transform:translateY(-.3px)}88%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M2.25 8.25A4.75 4.75 0 0 1 7 3.5L17 3.5A4.75 4.75 0 0 1 21.75 8.25L21.75 15.75A4.75 4.75 0 0 1 17 20.5L7 20.5A4.75 4.75 0 0 1 2.25 15.75Z\"/><path class=\"d\" d=\"M2.25 9.5H21.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="panel-top" {css} {shapes} {...props} />
