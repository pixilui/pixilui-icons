<script module>
  /*! PixilUI Icons. MIT. */
  const css = "/* Animated icon by PixilUI. Drawn and animated by PixilUI. */\n.pxi-sidebar-right{stroke-width:var(--pxi-stroke,1.5);overflow:visible}.pxi-sidebar-right *{transform-box:fill-box;transform-origin:center}@media (prefers-reduced-motion:no-preference){:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-right .d{animation:pxi-sidebar-right-d .8s}@keyframes pxi-sidebar-right-d{0%{animation-timing-function:cubic-bezier(.45,0,.2,1)}26%{transform:translateX(3.4px) scale(1,.9)}36%{transform:translateX(3.4px) scale(1,.9);animation-timing-function:cubic-bezier(.23,1,.32,1)}62%{transform:translateX(-1.3px)}84%{transform:translateX(.2px)}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-right .l{animation:pxi-sidebar-right-l .8s}@keyframes pxi-sidebar-right-l{0%{animation-timing-function:cubic-bezier(.55,0,1,.45)}14%{transform:translateX(2px);opacity:0}15%,48%{transform:translateX(2px);opacity:0;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{opacity:1}76%{transform:translateX(-.4px)}92%{transform:none}}:is(:where(button,a,[role=button],[data-pxi]):is(:hover,:focus-visible),[data-pxi-play]) .pxi-sidebar-right .f{animation:pxi-sidebar-right-f .8s}@keyframes pxi-sidebar-right-f{0%,40%{transform:none;animation-timing-function:cubic-bezier(.23,1,.32,1)}58%{transform:translateX(-.5px)}80%{transform:none}}}";
  const shapes = "<path class=\"f\" d=\"M2.25 8.25A4.75 4.75 0 0 1 7 3.5L17 3.5A4.75 4.75 0 0 1 21.75 8.25L21.75 15.75A4.75 4.75 0 0 1 17 20.5L7 20.5A4.75 4.75 0 0 1 2.25 15.75Z\"/><path class=\"d\" d=\"M15 3.5V20.5\"/><path class=\"l\" d=\"M17.75 7.75H18.9M17.75 10.75H18.9\"/>";
</script>

<script>
  import Icon from "../lib/Icon.svelte";

  let props = $props();
</script>

<Icon id="sidebar-right" {css} {shapes} {...props} />
