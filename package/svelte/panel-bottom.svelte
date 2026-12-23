<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-panel-bottom{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-panel-bottom *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-panel-bottom .d{animation:pxi-panel-bottom-d .8s}@keyframes pxi-panel-bottom-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(3.2px) scale(.92,1)}36%{transform:translateY(3.2px) scale(.92,1);animation-timing-function:cubic-bezier(.23,1,.32,1)}60%{transform:translateY(-2.4px)}82%{transform:translateY(.3px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-panel-bottom .f{animation:pxi-panel-bottom-f .8s}@keyframes pxi-panel-bottom-f{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateY(.5px)}36%{transform:translateY(.5px);animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateY(-.8px)}80%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M2.25 8.25A4.75 4.75 0 0 1 7 3.5L17 3.5A4.75 4.75 0 0 1 21.75 8.25L21.75 15.75A4.75 4.75 0 0 1 17 20.5L7 20.5A4.75 4.75 0 0 1 2.25 15.75Z\"/><path class=\"d\" d=\"M2.25 14.5H21.75\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="panel-bottom" {css} {shapes} {...props} />
